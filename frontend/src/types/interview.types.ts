import {
  InterviewDecisionEnum,
  InterviewEnum,
  InterviewStatusEnum,
  InterviewTimelineEventEnum,
} from "@/lib/enums";
import { TokenUsage } from "@/types/chat-model.types";
import { TranscriptMessage } from "@/types/media.types";
import { Job, SimulationJob } from "@/types/job.types";

export type Interview = {
  _id: string;
  candidateName: string;
  candidateEmail: string;
  type: InterviewEnum;
  job: string | Job | SimulationJob;
  transcript?: TranscriptMessage[];
  status: InterviewStatusEnum;
  decision: InterviewDecisionEnum;
  timeline?: InterviewTimeline[];
  tokenUsage?: TokenUsage;
  createdAt: Date;
  updatedAt: Date;
};

export type InterviewTimeline = {
  event: InterviewTimelineEventEnum;
  timestamp: Date;
};
