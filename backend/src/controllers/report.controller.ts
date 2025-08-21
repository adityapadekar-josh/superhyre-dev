import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import { parseStringPromise } from "xml2js";
import mongoose, { FilterQuery, PipelineStage } from "mongoose";

import { TPromptContent } from "../types/chat-model.types";
import { IJob, ISimulationJob } from "../types/job.types";
import {
  IDetailedReport,
  IJobInterviewQueueReportList,
  IJobReportsList,
} from "../types/report.types";
import {
  AIServiceEnum,
  InterviewDecisionEnum,
  InterviewEnum,
  InterviewStatusEnum,
  JobStatusEnum,
  ReportEnum,
} from "../lib/enums";
import { prompts } from "../lib/prompts";
import { CustomAPIError, processServerError } from "../errors";
import { ReportModel } from "../models/report.model";
import { InterviewModel } from "../models/interview.model";
import { JobModel } from "../models/job.model";
import { SimulationJobModel } from "../models/simulation-job.model";
import * as LangchainService from "../services/langchain.services";
import * as TokenUsageService from "../services/token-usage.services";
import { Log } from "../services/logger.services";
import {
  processDataCollectionPoints,
  processReportGenerationPoints,
  questionsArrayToString,
} from "../utils/process-questions.util";
import {
  convertTranscriptToString,
  processTranscript,
} from "../utils/process-transcript.util";
import { safeParseNumber } from "../utils/safe-parse.util";
import { attemptWithRetry } from "../services/retry.services";

export const generateReportForVirtualInterview: RequestHandler = async (
  req,
  res,
) => {
  const { interviewId, questions, promptContent } = req.body;

  try {
    await attemptWithRetry(
      async () => {
        const interview = await InterviewModel.findById(interviewId);
        if (!interview) {
          Log.Event.report.error(
            `Report generation failed. Invalid interview ID: ${interviewId}`,
          );
          throw new CustomAPIError("Invalid interview", StatusCodes.NOT_FOUND);
        }

        let job: IJob | ISimulationJob | null;
        if (interview.type === InterviewEnum.SIMULATION_VIRTUAL) {
          job = await SimulationJobModel.findById(interview.job);
        } else {
          job = await JobModel.findById(interview.job);
        }

        if (
          !job ||
          job.status === JobStatusEnum.CLOSED ||
          job.status === JobStatusEnum.ARCHIVED
        ) {
          Log.Event.report.error(
            `Report generation failed. Invalid job - Interview ID: ${interviewId}`,
          );
          throw new CustomAPIError("Invalid job", StatusCodes.NOT_FOUND);
        }

        const questionsSting = questionsArrayToString(questions);
        const transcript = processTranscript(promptContent);

        await InterviewModel.findByIdAndUpdate(interviewId, {
          transcript: transcript,
          status: InterviewStatusEnum.COMPLETED,
        });

        const transcriptString = convertTranscriptToString(transcript);

        const feedbackAndScorePromptContent: TPromptContent = [
          ["system", prompts.feedbackAndScore.messages[0][1]],
          ["user", transcriptString],
        ];

        const feedbackAndScoreChain = LangchainService.initializeChatChain(
          prompts.feedbackAndScore.modal,
          prompts.feedbackAndScore.environment,
          feedbackAndScorePromptContent,
        );

        const feedbackResponse = await feedbackAndScoreChain.invoke({
          role: job.role,
          requiredExperience: job.requiredExperience,
          questions: questionsSting,
        });

        if (
          !feedbackResponse ||
          feedbackResponse.content.toString() === "" ||
          !feedbackResponse.response_metadata ||
          !feedbackResponse.response_metadata.tokenUsage
        ) {
          Log.Event.report.error(
            `Report generation failed. Error generating feedback - Interview ID: ${interviewId}`,
          );
          throw new CustomAPIError(
            "Error generating feedback",
            StatusCodes.INTERNAL_SERVER_ERROR,
          );
        }

        if (job?.__t !== "SimulationJob") {
          TokenUsageService.updateAIServiceTokenUsage(
            job.createdBy.toString(),
            AIServiceEnum.REPORT,
            {
              completionTokens: safeParseNumber(
                feedbackResponse.response_metadata.tokenUsage.completionTokens,
              ),
              promptTokens: safeParseNumber(
                feedbackResponse.response_metadata.tokenUsage.promptTokens,
              ),
              totalTokens: safeParseNumber(
                feedbackResponse.response_metadata.tokenUsage.totalTokens,
              ),
            },
          );
        }

        let dataPointQuestionsList = "";
        let index = 0;
        if (job.reportGenerationDataPoints.length > 0) {
          const [resultString, updatedIndex] = processReportGenerationPoints(
            job.reportGenerationDataPoints,
            index,
          );
          dataPointQuestionsList += resultString;
          index = updatedIndex;
        }

        if (job.dataCollectionPoints.length > 0) {
          const [resultString, updatedIndex] = processDataCollectionPoints(
            job.dataCollectionPoints,
            index,
          );
          dataPointQuestionsList += resultString;
          index = updatedIndex;
        }

        let dataPointsResponse;
        if (index) {
          const dataPointsPromptContent: TPromptContent = [
            ["system", prompts.dataPoints.messages[0][1]],
          ];

          const dataPointsChain = LangchainService.initializeChatChain(
            prompts.dataPoints.modal,
            prompts.dataPoints.environment,
            dataPointsPromptContent,
          );

          dataPointsResponse = await dataPointsChain.invoke({
            transcript: transcriptString,
            dataPointQuestionsList,
          });

          if (
            !dataPointsResponse ||
            dataPointsResponse.content.toString() === "" ||
            !dataPointsResponse.response_metadata ||
            !dataPointsResponse.response_metadata.tokenUsage
          ) {
            Log.Event.report.error(
              `Report generation failed. Error generating data points feedback - Interview ID: ${interviewId}`,
            );
            throw new CustomAPIError(
              "Error generating data points feedback",
              StatusCodes.INTERNAL_SERVER_ERROR,
            );
          }

          if (job?.__t !== "SimulationJob") {
            TokenUsageService.updateAIServiceTokenUsage(
              job.createdBy.toString(),
              AIServiceEnum.REPORT,
              {
                completionTokens: safeParseNumber(
                  dataPointsResponse.response_metadata.tokenUsage
                    .completionTokens,
                ),
                promptTokens: safeParseNumber(
                  dataPointsResponse.response_metadata.tokenUsage.promptTokens,
                ),
                totalTokens: safeParseNumber(
                  dataPointsResponse.response_metadata.tokenUsage.totalTokens,
                ),
              },
            );
          }
        }

        const feedbackXmlParsedResult = await parseStringPromise(
          feedbackResponse.content.toString(),
        );

        let overallScore = 0;

        const report = {
          overview: feedbackXmlParsedResult?.report?.overview[0],
          questions:
            feedbackXmlParsedResult?.report?.questions[0]?.question?.map(
              (question: any) => {
                const accuracy = safeParseNumber(
                  question?.scores[0]?.accuracy[0],
                );
                const relevance = safeParseNumber(
                  question?.scores[0]?.relevance[0],
                );
                const completeness = safeParseNumber(
                  question?.scores[0]?.completeness[0],
                );
                const totalScore = safeParseNumber(
                  ((accuracy + relevance + completeness) / 3).toFixed(0),
                );
                overallScore += totalScore;

                return {
                  question: question?.text[0],
                  feedback: question?.feedback[0],
                  improvements: question?.improvement[0],
                  scores: {
                    accuracy,
                    relevance,
                    completeness,
                  },
                  totalScore,
                };
              },
            ),
        };

        const dataPointsXmlParsedResult = await parseStringPromise(
          dataPointsResponse?.content.toString() || "",
        );

        const dataPoints = dataPointsXmlParsedResult?.data_points?.point.map(
          (dataPoint: any) => {
            return {
              question: dataPoint.text[0],
              result: dataPoint.result[0],
              feedback: dataPoint.feedback[0],
            };
          },
        );

        const overallScoreInPercentage = (overallScore / 4).toFixed(2);

        await ReportModel.create({
          interview: interviewId,
          overview: report.overview,
          type: ReportEnum.VIRTUAL,
          overallScore: safeParseNumber(overallScoreInPercentage),
          questions: report.questions,
          dataPoints: dataPoints ? dataPoints : [],
        });
      },
      { retryDelay: 5000 },
    );

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Report generated successfully",
    });
    Log.Event.report.success(`Report generated - Interview ID: ${interviewId}`);
  } catch (error) {
    Log.Event.report.error(
      `Report generation failed - Interview ID: ${interviewId}`,
    );
    processServerError(error, "Failed to generate report. Please try again");
  }
};

export const fetchReportsForJob: RequestHandler = async (req, res) => {
  const { id: jobId } = req.params;
  const { page = "1", search = "", filter = "", decision } = req.query;

  const ITEMS_PER_PAGE = 10;
  const currentPage = Math.max(1, parseInt(page as string));
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  const allowedFilters = ["candidateName", "candidateEmail"];

  let searchCondition: FilterQuery<IJobReportsList> = {
    "interviewData.job": new mongoose.Types.ObjectId(jobId),
  };

  if (
    decision &&
    Object.values(InterviewDecisionEnum).includes(
      decision as InterviewDecisionEnum,
    )
  ) {
    searchCondition["interviewData.decision"] = decision;
  }

  if (search) {
    if (!filter || !allowedFilters.includes(filter as string)) {
      searchCondition["interviewData.candidateName"] = {
        $regex: search,
        $options: "i",
      };
    } else {
      searchCondition[`interviewData.${filter}`] = {
        $regex: search,
        $options: "i",
      };
    }
  }

  try {
    const [reports, totalReports] = await Promise.all([
      ReportModel.aggregate<IJobReportsList>([
        {
          $lookup: {
            from: "interviews",
            localField: "interview",
            foreignField: "_id",
            as: "interviewData",
          },
        },
        { $unwind: "$interviewData" },
        { $match: searchCondition },
        { $sort: { createdAt: -1 } },
        { $skip: offset },
        { $limit: ITEMS_PER_PAGE },
        {
          $project: {
            overview: 1,
            type: 1,
            overallScore: 1,
            interview: {
              _id: "$interviewData._id",
              candidateName: "$interviewData.candidateName",
              candidateEmail: "$interviewData.candidateEmail",
              decision: "$interviewData.decision",
            },
            createdAt: 1,
            updatedAt: 1,
          },
        },
      ]),
      ReportModel.aggregate([
        {
          $lookup: {
            from: "interviews",
            localField: "interview",
            foreignField: "_id",
            as: "interviewData",
          },
        },
        { $unwind: "$interviewData" },
        { $match: searchCondition },
        { $count: "total" },
      ]),
    ]);

    const total = totalReports[0]?.total || 0;

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Reports fetched successfully",
      result: {
        data: reports,
        currentPage,
        totalPages: Math.ceil(total / ITEMS_PER_PAGE),
        totalItems: total,
      },
    });
  } catch (error) {
    processServerError(error, "Failed to fetch reports");
  }
};

export const fetchDetailedReport: RequestHandler = async (req, res) => {
  const { id } = req.params;

  try {
    const detailedReport = await ReportModel.aggregate<IDetailedReport>([
      { $match: { _id: new mongoose.Types.ObjectId(id) } },
      {
        $lookup: {
          from: "interviews",
          localField: "interview",
          foreignField: "_id",
          as: "interviewData",
        },
      },
      {
        $unwind: "$interviewData",
      },
      {
        $lookup: {
          from: "jobs",
          localField: "interviewData.job",
          foreignField: "_id",
          as: "jobData",
        },
      },
      {
        $unwind: "$jobData",
      },
      {
        $project: {
          _id: 1,
          overview: 1,
          type: 1,
          overallScore: 1,
          questions: 1,
          dataPoints: 1,
          createdAt: 1,
          updatedAt: 1,
          interview: {
            _id: "$interviewData._id",
            candidateName: "$interviewData.candidateName",
            candidateEmail: "$interviewData.candidateEmail",
            transcript: "$interviewData.transcript",
            type: "$interviewData.type",
            status: "$interviewData.status",
            decision: "$interviewData.decision",
            timeline: "$interviewData.timeline",
            tokenUsage: "$interviewData.tokenUsage",
            createdAt: "$interviewData.createdAt",
            updatedAt: "$interviewData.updatedAt",
          },
          job: {
            _id: "$jobData._id",
            jobDescription: "$jobData.jobDescription",
            role: "$jobData.role",
            requiredExperience: "$jobData.requiredExperience",
            salary: "$jobData.salary",
            employmentType: "$jobData.employmentType",
            location: "$jobData.location",
            workSite: "$jobData.workSite",
            reportGenerationDataPoints: "$jobData.reportGenerationDataPoints",
            dataCollectionPoints: "$jobData.dataCollectionPoints",
            status: "$jobData.status",
          },
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    if (
      detailedReport.length !== 0 &&
      detailedReport[0].job &&
      detailedReport[0].dataPoints.length >
        detailedReport[0].job.reportGenerationDataPoints.length
    ) {
      let index = detailedReport[0].job.reportGenerationDataPoints.length;

      for (
        let i = 0;
        i < detailedReport[0].job.dataCollectionPoints.length &&
        index < detailedReport[0].dataPoints.length;
        i++, index++
      ) {
        detailedReport[0].dataPoints[index].preferredAnswer =
          detailedReport[0].job.dataCollectionPoints[i].answer;
      }
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Report fetched successfully",
      result: detailedReport[0],
    });
  } catch (error) {
    processServerError(error, "Failed to fetch detailed report");
  }
};

export const fetchInterviewQueueReportForJob: RequestHandler = async (
  req,
  res,
) => {
  const { id: jobId } = req.params;
  const { page = "1", search = "", filter = "" } = req.query;

  const ITEMS_PER_PAGE = 10;
  const currentPage = Math.max(1, parseInt(page as string));
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  const allowedFilters = ["candidateName", "candidateEmail", "status"];

  const baseStages: PipelineStage[] = [
    {
      $match: {
        job: new mongoose.Types.ObjectId(jobId),
      },
    },
    {
      $lookup: {
        from: "reports",
        localField: "_id",
        foreignField: "interview",
        as: "reportCheck",
      },
    },
    {
      $match: {
        $or: [
          { status: { $ne: InterviewStatusEnum.COMPLETED } },
          {
            $and: [
              { status: InterviewStatusEnum.COMPLETED },
              { reportCheck: { $size: 0 } },
            ],
          },
        ],
      },
    },
  ];

  let searchStage: PipelineStage[] = [];
  if (search) {
    const searchField =
      !filter || !allowedFilters.includes(filter as string)
        ? "candidateName"
        : (filter as string);

    searchStage = [
      {
        $match: {
          [searchField]: {
            $regex: search as string,
            $options: "i",
          },
        },
      },
    ];
  }

  try {
    const [interviews, totalInterviews] = await Promise.all([
      InterviewModel.aggregate<IJobInterviewQueueReportList>([
        ...baseStages,
        ...searchStage,
        { $sort: { createdAt: -1 } },
        { $skip: offset },
        { $limit: ITEMS_PER_PAGE },
        {
          $project: {
            _id: 1,
            candidateName: 1,
            candidateEmail: 1,
            type: 1,
            status: 1,
            createdAt: 1,
            updatedAt: 1,
          },
        },
      ]),
      InterviewModel.aggregate([
        ...baseStages,
        ...searchStage,
        { $count: "total" },
      ]),
    ]);

    const total = totalInterviews[0]?.total || 0;

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview queue fetched successfully",
      result: {
        data: interviews,
        currentPage,
        totalPages: Math.ceil(total / ITEMS_PER_PAGE),
        totalItems: total,
      },
    });
  } catch (error) {
    processServerError(error, "Failed to fetch interview queue");
  }
};
