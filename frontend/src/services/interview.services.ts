import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";
import { PromptContent } from "@/types/chat-model.types";
import { Interview } from "@/types/interview.types";
import { InterviewDecisionEnum, InterviewTimelineEventEnum } from "@/lib/enums";

export const fetchInterview = async (
  interviewId: string,
): Promise<AxiosResponse<CustomApiResponse<Interview>>> => {
  return await api.get(`/interview/${interviewId}`);
};

export const initiateInterview = async (
  interviewId: string,
  candidateName: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/interview/initiate/${interviewId}`, {
    candidateName,
  });
};

export const startInterview = async (
  interviewId: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/interview/start/${interviewId}`);
};

export const terminateInterview = async (
  interviewId: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/interview/terminate/${interviewId}`);
};

export const virtualInterviewAI = async (
  promptContent: PromptContent,
  jobId: string,
  interviewId: string,
): Promise<AxiosResponse<CustomApiResponse<string>>> => {
  return await api.post("/interview/virtual/ai", {
    promptContent,
    jobId,
    interviewId,
  });
};

export const updateInterviewAcceptDecision = async (
  interviewId: string,
  decision: InterviewDecisionEnum,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/interview/update/decision/${interviewId}`, {
    decision,
  });
};

export const updateInterviewTimeline = async (
  interviewId: string,
  event: InterviewTimelineEventEnum,
  timestamp: Date,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/interview/update/timeline/${interviewId}`, {
    event,
    timestamp,
  });
};
