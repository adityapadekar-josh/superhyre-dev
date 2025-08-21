import Joi from "joi";
import {
  InterviewDecisionEnum,
  InterviewEnum,
  InterviewTimelineEventEnum,
} from "../lib/enums";

export const VirtualInterviewAISchema = Joi.object({
  promptContent: Joi.array()
    .items(Joi.array().items(Joi.string().trim()).length(2))
    .required(),
  jobId: Joi.string().trim().required(),
  interviewId: Joi.string().trim().required(),
});

export const UpdateInterviewAcceptDecisionSchema = Joi.object({
  decision: Joi.string()
    .trim()
    .valid(...Object.values(InterviewDecisionEnum))
    .required(),
});

export const CreateInterviewSchema = Joi.object({
  jobId: Joi.string().trim().required(),
  type: Joi.string()
    .trim()
    .valid(InterviewEnum.TECHNICAL, InterviewEnum.VIRTUAL)
    .required(),
});

export const InitiateInterviewSchema = Joi.object({
  candidateName: Joi.string().trim().required(),
});

export const UpdateInterviewTimelineSchema = Joi.object({
  event: Joi.string()
    .trim()
    .valid(...Object.values(InterviewTimelineEventEnum))
    .required(),
  timestamp: Joi.date().required(),
});
