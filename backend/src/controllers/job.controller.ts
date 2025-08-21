import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import mongoose, { FilterQuery, PipelineStage } from "mongoose";

import { envConfig } from "../config/env.config";
import { IJob, IJobApplication, IJobStatistics } from "../types/job.types";
import { TPromptContent } from "../types/chat-model.types";
import { prompts } from "../lib/prompts";
import {
  AIServiceEnum,
  InterviewDecisionEnum,
  InterviewEnum,
  InterviewStatusEnum,
  JobStatusEnum,
} from "../lib/enums";
import { CustomAPIError, processServerError } from "../errors";
import { JobModel } from "../models/job.model";
import { InterviewModel } from "../models/interview.model";
import { UserModel } from "../models/user.model";
import { OrganizationModel } from "../models/organization.model";
import { JobApplicationJobModel } from "../models/job-application.model";
import * as LangchainService from "../services/langchain.services";
import * as TokenUsageService from "../services/token-usage.services";
import { Log } from "../services/logger.services";
import { sendEmail } from "../utils/email.util";
import { safeParseNumber } from "../utils/safe-parse.util";

export const fetchJobs: RequestHandler = async (req, res) => {
  const { status } = req.query;
  const user = req.user!;

  const filter: FilterQuery<IJob> = {
    createdBy: user._id,
    status: status ? status : JobStatusEnum.OPEN,
  };

  try {
    const jobs = await JobModel.find(filter)
      .select("-questions")
      .sort({ createdAt: -1 });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Jobs fetched successfully",
      result: jobs,
    });
  } catch (error) {
    processServerError(error, "Failed to fetch jobs");
  }
};

export const fetchJob: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const { questions } = req.query;

  let selectStatement = "-questions";
  if (questions === "true") {
    selectStatement = "";
  }

  try {
    const job = await JobModel.findById(id).select(selectStatement);

    if (!job) {
      throw new CustomAPIError("Job not available", StatusCodes.NOT_FOUND);
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Job fetched successfully",
      result: job,
    });
  } catch (error) {
    processServerError(error, "Failed to fetch job. Please try again");
  }
};

export const fetchJobForInterview: RequestHandler = async (req, res) => {
  const { id } = req.params;

  try {
    const job = await JobModel.findById(id);

    if (!job) {
      throw new CustomAPIError("Job not available", StatusCodes.NOT_FOUND);
    }

    job.questions = job.questions.sort(() => 0.5 - Math.random()).slice(0, 4);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Jobs fetched successfully",
      result: job,
    });
  } catch (error) {
    Log.Event.interview.error(`Interview job fetch failed - Job ID: ${id}`);
    processServerError(error, "Failed to fetch job. Please try again");
  }
};

export const generateQuestionsWithAi: RequestHandler = async (req, res) => {
  const { roleName, jobDescription, requiredExperience } = req.body;
  const user = req.user!;

  try {
    let promptContent: TPromptContent = [
      ["system", prompts.questionGeneration.informational.messages[0][1]],
    ];

    const questionGenerationChain = LangchainService.initializeChatChain(
      prompts.questionGeneration.modal,
      prompts.questionGeneration.environment,
      promptContent,
    );

    const response = await questionGenerationChain.invoke({
      roleName,
      jobDescription,
      requiredExperience,
    });

    if (
      !response ||
      response.content.toString() === "" ||
      !response.response_metadata ||
      !response.response_metadata.tokenUsage
    ) {
      throw new CustomAPIError(
        "Error generating question",
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }

    TokenUsageService.updateAIServiceTokenUsage(
      user._id.toString(),
      AIServiceEnum.REPORT,
      {
        completionTokens: safeParseNumber(
          response.response_metadata.tokenUsage.completionTokens,
        ),
        promptTokens: safeParseNumber(
          response.response_metadata.tokenUsage.promptTokens,
        ),
        totalTokens: safeParseNumber(
          response.response_metadata.tokenUsage.totalTokens,
        ),
      },
    );

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Question generated successfully",
      result: response.content.toString(),
    });

    Log.Activity.success(user._id, "Question generated successfully wih AI");
  } catch (error) {
    Log.Activity.error(user._id, "Failed to generate question with AI");
    processServerError(error, "Failed to generate question. Please try again");
  }
};

export const createJob: RequestHandler = async (req, res) => {
  const body = req.body;
  const user = req.user!;

  try {
    await JobModel.create({
      ...body,
      createdBy: user._id,
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Sequence created successfully",
    });

    Log.Activity.success(user._id, "Job created");
  } catch (error) {
    Log.Activity.error(user._id, "Job creation failed");
    processServerError(error, "Failed to create sequence. Please try again");
  }
};

export const editJob: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const body = req.body;
  const user = req.user!;

  try {
    await JobModel.findByIdAndUpdate(id, {
      ...body,
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Sequence updated successfully",
    });

    Log.Activity.success(user._id, "Job updated");
  } catch (error) {
    Log.Activity.error(user._id, "Job update failed");
    processServerError(error, "Failed to update sequence. Please try again");
  }
};

export const fetchJobStatistics: RequestHandler = async (req, res) => {
  const { status } = req.query;
  const user = req.user!;

  const matchStage: PipelineStage.Match["$match"] = {
    createdBy: user._id,
    status: status ? status : JobStatusEnum.OPEN,
    __t: { $exists: false },
  };

  try {
    const jobReportStatistics = await JobModel.aggregate<IJobStatistics>([
      { $match: matchStage },
      {
        $lookup: {
          from: "interviews",
          let: { jobId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$job", "$$jobId"] },
              },
            },
            {
              $group: {
                _id: null,
                attempted: { $sum: 1 },
                completed: {
                  $sum: {
                    $cond: [
                      { $eq: ["$status", InterviewStatusEnum.COMPLETED] },
                      1,
                      0,
                    ],
                  },
                },
                terminated: {
                  $sum: {
                    $cond: [
                      { $eq: ["$status", InterviewStatusEnum.TERMINATED] },
                      1,
                      0,
                    ],
                  },
                },
                pendingCount: {
                  $sum: {
                    $cond: [
                      { $eq: ["$decision", InterviewDecisionEnum.PENDING] },
                      1,
                      0,
                    ],
                  },
                },
                shortlistedCount: {
                  $sum: {
                    $cond: [
                      { $eq: ["$decision", InterviewDecisionEnum.SHORTLISTED] },
                      1,
                      0,
                    ],
                  },
                },
                rejectedCount: {
                  $sum: {
                    $cond: [
                      { $eq: ["$decision", InterviewDecisionEnum.REJECTED] },
                      1,
                      0,
                    ],
                  },
                },
              },
            },
          ],
          as: "interviewStats",
        },
      },
      {
        $lookup: {
          from: "jobapplications",
          let: { jobId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$job", "$$jobId"] },
              },
            },
            {
              $group: {
                _id: null,
                count: { $sum: 1 },
              },
            },
          ],
          as: "applicationStats",
        },
      },
      {
        $addFields: {
          interviewStats: {
            $cond: {
              if: { $eq: [{ $size: "$interviewStats" }, 0] },
              then: [
                {
                  attempted: 0,
                  completed: 0,
                  terminated: 0,
                  pendingCount: 0,
                  shortlistedCount: 0,
                  rejectedCount: 0,
                },
              ],
              else: "$interviewStats",
            },
          },
          applicationStats: {
            $cond: {
              if: { $eq: [{ $size: "$applicationStats" }, 0] },
              then: [{ count: 0 }],
              else: "$applicationStats",
            },
          },
        },
      },
      {
        $project: {
          _id: 1,
          role: 1,
          employmentType: 1,
          location: 1,
          workSite: 1,
          interviewStats: {
            $let: {
              vars: { stats: { $arrayElemAt: ["$interviewStats", 0] } },
              in: {
                attempted: "$$stats.attempted",
                completed: "$$stats.completed",
                terminated: "$$stats.terminated",
                pendingCount: "$$stats.pendingCount",
                shortlistedCount: "$$stats.shortlistedCount",
                rejectedCount: "$$stats.rejectedCount",
              },
            },
          },
          applicationStats: {
            $let: {
              vars: { stats: { $arrayElemAt: ["$applicationStats", 0] } },
              in: {
                count: "$$stats.count",
              },
            },
          },
          createdAt: 1,
          updatedAt: 1,
        },
      },
      { $sort: { updatedAt: -1 } },
    ]);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Jobs fetched successfully with interview and report statistics",
      result: jobReportStatistics,
    });
  } catch (error) {
    processServerError(error, "Failed to fetch jobs with statistics");
  }
};

export const sendInterviewInvites: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const { emails, type } = req.body;
  const user = req.user!;

  try {
    if (user.credits < emails.length) {
      throw new CustomAPIError(
        "Insufficient credits available",
        StatusCodes.FORBIDDEN,
      );
    }

    const job = await JobModel.findById(id);

    if (
      !job ||
      job.status === JobStatusEnum.ARCHIVED ||
      job.status === JobStatusEnum.CLOSED
    ) {
      throw new CustomAPIError("Job not available", StatusCodes.NOT_FOUND);
    }

    let successfulInvites = 0;

    const invitePromises = emails.map(async (email: string) => {
      try {
        const interview = await InterviewModel.create({
          candidateEmail: email,
          job: job._id,
          type,
        });

        const emailSubject = "Interview Invite";
        const emailBody = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Interview Invitation</title><style> body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; } .header { background-color: #f4f4f4; padding: 20px; text-align: center; } .content { padding: 20px; } .button {  display: inline-block; padding: 10px 20px; background: linear-gradient(to right, #516DF7, #641EFD); color: #ffffff; text-decoration: none; border-radius: 5px;  } .footer { margin-top: 20px; font-size: 0.8em; text-align: center; color: #666; }</style></head><body><div class="header"><h1>Interview Invitation</h1></div><div class="content"><p>Dear Candidate,</p><p>We are pleased to invite you to participate in an interview for the position of<strong>${job.role}</strong>.</p><p>This interview will be conducted online through our platform. Please click the button below to access the interview:</p><p style="text-align: center;"><a href="${envConfig.clientUrl}/interview/${interview._id}" class="button">Start Your Interview</a></p><p>Please note:</p><ul><li>Ensure you have a stable internet connection before starting.</li><li>Find a quiet place where you can focus without interruptions.</li><li>The interview may include various types of questions, including multiple-choice and open-ended questions.</li></ul><p>If you have any questions or need to reschedule, please don't hesitate to contact us.</p><p>We look forward to learning more about you and wish you the best of luck!</p><p>Best regards,<br>The Hiring Team</p></div><div class="footer"><p>This is an automated message. Please do not reply to this email.</p></div></body></html>`;

        await sendEmail(email, emailSubject, emailBody);
        successfulInvites++;
      } catch (error) {
        console.log(error);
        Log.Activity.error(
          user._id,
          `Interview invite failed - User ID: ${user._id}, Job: ${job._id} (${job.role}), Candidate Email: ${email}`,
        );
      }
    });

    const results = await Promise.all(invitePromises);

    await UserModel.findByIdAndUpdate(user._id, {
      $inc: { credits: -successfulInvites },
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview invitations have been processed successfully",
      results,
    });
    Log.Activity.success(user._id, "Interview invites sent");
  } catch (error) {
    Log.Activity.error(user._id, "Interview invites failed to send");
    processServerError(error, "Failed to send interview invites");
  }
};

export const publishJob: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const user = req.user!;

  try {
    const [job, organization] = await Promise.all([
      JobModel.findById(id),
      OrganizationModel.findOne({ createdBy: user._id }),
    ]);

    if (!job || job.createdBy.toString() !== user._id.toString()) {
      throw new CustomAPIError("Job not found", StatusCodes.NOT_FOUND);
    }

    if (!organization) {
      throw new CustomAPIError(
        "You need to create an organization before publishing a job",
        StatusCodes.CONFLICT,
      );
    }

    if ([JobStatusEnum.CLOSED, JobStatusEnum.ARCHIVED].includes(job.status)) {
      throw new CustomAPIError(
        `${job.status.charAt(0) + job.status.slice(1).toLowerCase()} jobs cannot be published.`,
        StatusCodes.CONFLICT,
      );
    }

    await JobModel.findByIdAndUpdate(id, { published: true });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Job published successfully",
    });
    Log.Activity.success(user._id, "Job published");
  } catch (error) {
    Log.Activity.error(user._id, "Job publishing failed");
    processServerError(error, "Failed to publish the job. Please try again");
  }
};

export const unpublishJob: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const user = req.user!;

  try {
    const job = await JobModel.findById(id);

    if (!job || job.createdBy.toString() !== user._id.toString()) {
      throw new CustomAPIError("Job not found", StatusCodes.NOT_FOUND);
    }

    await JobModel.findByIdAndUpdate(id, { published: false });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Job unpublished successfully",
    });
    Log.Activity.success(user._id, "Job unpublished");
  } catch (error) {
    Log.Activity.error(user._id, "Job unpublishing failed");
    processServerError(error, "Failed to unpublish the job. Please try again");
  }
};

export const fetchPublishedJob: RequestHandler = async (req, res) => {
  const { organization, role, id } = req.params;

  try {
    const organizationParts = organization.split("_");
    const organizationId = organizationParts.pop() || "";
    const organizationName = organizationParts.join(" ");
    const jobRole = role.split("_").join(" ");

    const [organizationDetails, jobDetails] = await Promise.all([
      OrganizationModel.findOne({
        _id: new mongoose.Types.ObjectId(organizationId),
        name: organizationName,
      }),
      JobModel.findOne({
        _id: new mongoose.Types.ObjectId(id),
        role: jobRole,
        published: true,
      }).populate(
        "-questions -reportGenerationDataPoints -dataCollectionPoints -status -published",
      ),
    ]);

    if (!organizationDetails || !jobDetails) {
      throw new CustomAPIError("Job not found", StatusCodes.BAD_REQUEST);
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Job fetched successfully",
      result: { organization: organizationDetails, job: jobDetails },
    });
  } catch (error) {
    processServerError(error, "Failed to fetch the job. Please try again");
  }
};

export const processJobApplication: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const {
    candidateName,
    candidateEmail,
    phoneNumber,
    resumeLink,
    coverLetter,
  } = req.body;
  try {
    const job = await JobModel.findById(id);

    if (
      !job ||
      job.status === JobStatusEnum.CLOSED ||
      job.status === JobStatusEnum.ARCHIVED
    ) {
      throw new CustomAPIError(
        "The job is no longer available",
        StatusCodes.NOT_FOUND,
      );
    }

    const creator = await UserModel.findById(job.createdBy);

    if (!creator || creator.credits <= 0) {
      throw new CustomAPIError(
        "Action cannot be completed at this time",
        StatusCodes.FORBIDDEN,
      );
    }

    const interview = await InterviewModel.create({
      candidateEmail,
      job: job._id,
      type: InterviewEnum.VIRTUAL,
    });

    await JobApplicationJobModel.create({
      job: job._id,
      candidateName,
      candidateEmail,
      phoneNumber,
      resumeLink,
      coverLetter,
      interview: interview._id,
    });

    const emailSubject = "Interview Invite";
    const emailBody = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Interview Invitation</title><style> body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; } .header { background-color: #f4f4f4; padding: 20px; text-align: center; } .content { padding: 20px; } .button {  display: inline-block; padding: 10px 20px; background: linear-gradient(to right, #516DF7, #641EFD); color: #ffffff; text-decoration: none; border-radius: 5px;  } .footer { margin-top: 20px; font-size: 0.8em; text-align: center; color: #666; }</style></head><body><div class="header"><h1>Interview Invitation</h1></div><div class="content"><p>Dear Candidate,</p><p>We are pleased to invite you to participate in an interview for the position of<strong>${job.role}</strong>.</p><p>This interview will be conducted online through our platform. Please click the button below to access the interview:</p><p style="text-align: center;"><a href="${envConfig.clientUrl}/interview/${interview._id}" class="button">Start Your Interview</a></p><p>Please note:</p><ul><li>Ensure you have a stable internet connection before starting.</li><li>Find a quiet place where you can focus without interruptions.</li><li>The interview may include various types of questions, including multiple-choice and open-ended questions.</li></ul><p>If you have any questions or need to reschedule, please don't hesitate to contact us.</p><p>We look forward to learning more about you and wish you the best of luck!</p><p>Best regards,<br>The Hiring Team</p></div><div class="footer"><p>This is an automated message. Please do not reply to this email.</p></div></body></html>`;

    await sendEmail(candidateEmail, emailSubject, emailBody);

    await UserModel.findByIdAndUpdate(creator._id, { $inc: { credits: -1 } });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Your application has been submitted successfully",
    });

    Log.Event.application.success(
      `Job application processed - Job ID: ${id}, Candidate: ${candidateName} (${candidateEmail})`,
    );
  } catch (error) {
    Log.Event.application.success(
      `Job application processing failed - Job ID: ${id}, Candidate: ${candidateName} (${candidateEmail})`,
    );

    processServerError(
      error,
      "There was an error processing your application. Please try again later",
    );
  }
};

export const fetchJobApplications: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const { page = "1", search = "", filter = "" } = req.query;
  const user = req.user!;

  const ITEMS_PER_PAGE = 10;
  const currentPage = Math.max(1, parseInt(page as string));
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  let searchCondition: FilterQuery<IJobApplication> = {
    job: new mongoose.Types.ObjectId(id),
  };

  const allowedFilters = ["candidateName", "candidateEmail", "phoneNumber"];

  if (search) {
    if (!filter || filter === "candidateName") {
      searchCondition = { candidateName: { $regex: search, $options: "i" } };
    } else if (allowedFilters.includes(filter as string)) {
      searchCondition = {
        [filter as string]: { $regex: search, $options: "i" },
      };
    }
  }

  try {
    const [jobApplications, totalJobApplications] = await Promise.all([
      JobApplicationJobModel.aggregate<IJobApplication>([
        { $match: searchCondition },
        { $sort: { createdAt: -1 } },
        { $skip: offset },
        { $limit: ITEMS_PER_PAGE },
        {
          $lookup: {
            from: "jobs",
            localField: "job",
            foreignField: "_id",
            as: "jobData",
          },
        },
        { $unwind: "$jobData" },
        { $match: { "jobData.createdBy": user._id } },
        {
          $project: {
            _id: 1,
            job: 1,
            candidateName: 1,
            candidateEmail: 1,
            phoneNumber: 1,
            resumeLink: 1,
            coverLetter: 1,
            interview: 1,
            createdAt: 1,
            updatedAt: 1,
          },
        },
      ]),
      JobApplicationJobModel.aggregate([
        { $match: searchCondition },
        {
          $lookup: {
            from: "jobs",
            localField: "job",
            foreignField: "_id",
            as: "jobData",
          },
        },
        { $unwind: "$jobData" },
        { $match: { "jobData.createdBy": user._id } },
        { $count: "total" },
      ]),
    ]);

    const total = totalJobApplications[0]?.total || 0;

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Job applications fetched successfully",
      result: {
        data: jobApplications,
        currentPage,
        totalPages: Math.ceil(total / ITEMS_PER_PAGE),
        totalItems: total,
      },
    });
  } catch (error) {
    processServerError(
      error,
      "Failed to fetch job applications. Please try again.",
    );
  }
};
