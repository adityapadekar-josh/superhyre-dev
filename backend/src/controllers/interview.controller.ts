import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";

import { IJob, ISimulationJob } from "../types/job.types";
import {
  AIServiceEnum,
  InterviewEnum,
  InterviewStatusEnum,
  JobStatusEnum,
} from "../lib/enums";
import { prompts } from "../lib/prompts";
import { CustomAPIError, processServerError } from "../errors";
import { JobModel } from "../models/job.model";
import { InterviewModel } from "../models/interview.model";
import { UserModel } from "../models/user.model";
import { SimulationJobModel } from "../models/simulation-job.model";
import * as LangchainService from "../services/langchain.services";
import * as TokenUsageService from "../services/token-usage.services";
import { Log } from "../services/logger.services";
import { formatDataPointQuestions } from "../utils/process-questions.util";
import { safeParseNumber } from "../utils/safe-parse.util";
import { attemptWithRetry } from "../services/retry.services";

export const fetchInterview: RequestHandler = async (req, res) => {
  const { id } = req.params;

  try {
    const interview = await InterviewModel.findById(id);

    if (!interview) {
      throw new CustomAPIError(
        "Interview not available",
        StatusCodes.NOT_FOUND,
      );
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview fetched successfully",
      result: interview,
    });
  } catch (error) {
    processServerError(error, "Failed to fetch interview. Please try again");
  }
};

export const initiateInterview: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const { candidateName } = req.body;

  try {
    const interview = await InterviewModel.findById(id);

    if (!interview) {
      throw new CustomAPIError(
        "Interview not available",
        StatusCodes.NOT_FOUND,
      );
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
      throw new CustomAPIError("Invalid job", StatusCodes.NOT_FOUND);
    }

    await InterviewModel.findByIdAndUpdate(id, {
      candidateName,
      status: InterviewStatusEnum.INITIATED,
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview initiated successfully",
    });

    Log.Event.interview.success(
      `Interview initiated - Interview ID: ${id}, Candidate Name: ${candidateName}`,
    );
  } catch (error) {
    Log.Event.interview.error(
      `Interview initiation failed - Interview ID: ${id}, Candidate Name: ${candidateName}`,
    );
    processServerError(error, "Failed to initiate interview. Please try again");
  }
};

export const startInterview: RequestHandler = async (req, res) => {
  const { id } = req.params;

  try {
    await attemptWithRetry(async () =>
      InterviewModel.findByIdAndUpdate(id, {
        status: InterviewStatusEnum.STARTED,
      }),
    );

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview started successfully",
    });

    Log.Event.interview.success(`Interview started - Interview ID: ${id}`);
  } catch (error) {
    Log.Event.interview.error(`Interview start failed - Interview ID: ${id}`);
    processServerError(error, "Failed to starte interview. Please try again");
  }
};

export const terminateInterview: RequestHandler = async (req, res) => {
  const { id } = req.params;

  try {
    await attemptWithRetry(() =>
      InterviewModel.findByIdAndUpdate(id, {
        status: InterviewStatusEnum.TERMINATED,
      }),
    );

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview terminated successfully",
    });

    Log.Event.interview.success(`Interview terminated - Interview ID: ${id}`);
  } catch (error) {
    Log.Event.interview.error(
      `Interview termination failed - Interview ID: ${id}`,
    );
    processServerError(
      error,
      "Failed to terminate interview. Please try again",
    );
  }
};

export const virtualInterviewAI: RequestHandler = async (req, res) => {
  const { promptContent, jobId, interviewId } = req.body;

  try {
    const response = await attemptWithRetry(async () => {
      const interview = await InterviewModel.findById(interviewId);
      if (!interview) {
        throw new CustomAPIError("Interview not found", StatusCodes.NOT_FOUND);
      }

      let job: IJob | ISimulationJob | null;
      if (interview.type === InterviewEnum.SIMULATION_VIRTUAL) {
        job = await SimulationJobModel.findById(jobId);
      } else {
        job = await JobModel.findById(jobId);
      }

      if (!job) {
        throw new CustomAPIError("Job not found", StatusCodes.NOT_FOUND);
      }

      const chain = LangchainService.initializeChatChain(
        prompts.interviewer.modal,
        prompts.interviewer.environment,
        promptContent,
      );

      let dataPoints = "";
      if (job.dataCollectionPoints.length !== 0) {
        dataPoints =
          prompts.interviewer.cases.dataPoints.mainPrompt +
          "\n" +
          formatDataPointQuestions(job.dataCollectionPoints);
      }

      const response = await chain.invoke({
        roleName: job.role,
        candidateName: interview.candidateName,
        questions: job.questions,
        dataPoints,
        jobDescription: job.jobDescription,
        requiredExperience: job.requiredExperience,
        employmentType: job.employmentType,
        workSite: job.workSite,
        benefits: job.benefits.join(", "),
        salaryCurrency: job.salary.currency,
        salaryValue: job.salary.value,
        salaryDuration: job.salary.duration,
      });

      if (
        !response ||
        response.content.toString() === "" ||
        !response.response_metadata ||
        !response.response_metadata.tokenUsage
      ) {
        throw new CustomAPIError(
          "Error generating chat",
          StatusCodes.INTERNAL_SERVER_ERROR,
        );
      }

      TokenUsageService.updateInterviewTokens(interviewId, {
        completionTokens: safeParseNumber(
          response.response_metadata.tokenUsage.completionTokens,
        ),
        promptTokens: safeParseNumber(
          response.response_metadata.tokenUsage.promptTokens,
        ),
        totalTokens: safeParseNumber(
          response.response_metadata.tokenUsage.totalTokens,
        ),
      });

      if (job?.__t !== "SimulationJob") {
        TokenUsageService.updateAIServiceTokenUsage(
          job.createdBy.toString(),
          AIServiceEnum.INTERVIEW,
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
      }
      return response;
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Chat generated successfully",
      result: response.content.toString(),
    });
  } catch (error) {
    Log.Event.interview.error(
      `Interview chat generation failed - Interview ID: ${interviewId}`,
    );
    processServerError(
      error,
      "Failed to generate interview chat. Please try again",
    );
  }
};

export const updateInterviewAcceptDecision: RequestHandler = async (
  req,
  res,
) => {
  const { id } = req.params;
  const { decision } = req.body;

  try {
    await InterviewModel.findByIdAndUpdate(id, {
      decision,
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: `Application ${decision.toLowerCase()}!`,
    });
  } catch (error) {
    processServerError(error, "Failed to update acceptance decision");
  }
};

export const updateInterviewTimeline: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const { event, timestamp } = req.body;

  try {
    await attemptWithRetry(() =>
      InterviewModel.findByIdAndUpdate(id, {
        $push: { timeline: { event, timestamp } },
      }),
    );

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview timeline updated successfully",
    });
  } catch (error) {
    Log.Event.interview.error(
      `Interview timeline update failed - Interview ID: ${id}, Event: ${event}, Timestamp:${new Date(timestamp).toString()}`,
    );
    processServerError(error, "Failed to update interview timeline");
  }
};
