import { Document, ObjectId } from "mongoose";

import { TTokenUsage } from "./chat-model.types";
import { TTranscriptMessage } from "./media.types";
import { IJob, ISimulationJob } from "./job.types";
import {
  InterviewDecisionEnum,
  InterviewStatusEnum,
  InterviewEnum,
  InterviewTimelineEventEnum,
} from "../lib/enums";

export interface IInterview extends Document {
  candidateName?: string;
  candidateEmail: string;
  type: InterviewEnum;
  job: ObjectId | IJob | ISimulationJob;
  transcript: TTranscriptMessage[];
  status: InterviewStatusEnum;
  decision: InterviewDecisionEnum;
  timeline: TInterviewTimeline[];
  tokenUsage: TTokenUsage;
  createdAt: Date;
  updatedAt: Date;
}

export type TInterviewTimeline = {
  event: InterviewTimelineEventEnum;
  timestamp: Date;
};
