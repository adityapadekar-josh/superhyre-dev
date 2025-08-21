import { ReportModel } from "../models/report.model";
import { InterviewModel } from "../models/interview.model";
import { TTokenUsage } from "../types/chat-model.types";
import { AIServiceTokenUsageModel } from "../models/ai-service-token-usage.model";
import { AIServiceEnum } from "../lib/enums";
import { Log } from "./logger.services";

export const updateInterviewTokens = async (
  interviewId: string,
  tokenUsage: TTokenUsage,
) => {
  try {
    await InterviewModel.findByIdAndUpdate(interviewId, {
      $inc: {
        "tokenUsage.completionTokens": tokenUsage.completionTokens,
        "tokenUsage.promptTokens": tokenUsage.promptTokens,
        "tokenUsage.totalTokens": tokenUsage.totalTokens,
      },
    });
  } catch (error) {
    Log.Event.interview.error(
      `Failed to update interview token usage - Interview ID: ${interviewId}, Token Usage: ${tokenUsage.totalTokens} (Prompt: ${tokenUsage.promptTokens}, Completion: ${tokenUsage.completionTokens})`,
    );
  }
};

export const updateReportGenerationTokens = async (
  reportId: string,
  tokenUsage: TTokenUsage,
) => {
  try {
    await ReportModel.findByIdAndUpdate(reportId, {
      $inc: {
        "tokenUsage.completionTokens": tokenUsage.completionTokens,
        "tokenUsage.promptTokens": tokenUsage.promptTokens,
        "tokenUsage.totalTokens": tokenUsage.totalTokens,
      },
    });
  } catch (error) {
    Log.Event.interview.error(
      `Failed to update report generation token usage - Report ID: ${reportId}, Token Usage: ${tokenUsage.totalTokens} (Prompt: ${tokenUsage.promptTokens}, Completion: ${tokenUsage.completionTokens})`,
    );
  }
};

export const updateAIServiceTokenUsage = async (
  userId: string,
  service: AIServiceEnum,
  tokenUsage: TTokenUsage,
) => {
  try {
    await AIServiceTokenUsageModel.findOneAndUpdate(
      { user: userId },
      {
        $inc: {
          [`${service}.completionTokens`]: tokenUsage.completionTokens,
          [`${service}.promptTokens`]: tokenUsage.promptTokens,
          [`${service}.totalTokens`]: tokenUsage.totalTokens,
        },
      },
      {
        upsert: true,
      },
    );
  } catch (error) {
    Log.Event.interview.error(
      `Failed to update ai service token usage - User ID: ${userId}, Service: ${service}, Token Usage: ${tokenUsage.totalTokens} (Prompt: ${tokenUsage.promptTokens}, Completion: ${tokenUsage.completionTokens})`,
    );
  }
};
