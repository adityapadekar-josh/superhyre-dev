import mongoose from "mongoose";

import { IInterview } from "../types/interview.types";
import {
  InterviewDecisionEnum,
  InterviewEnum,
  InterviewStatusEnum,
} from "../lib/enums";

const InterviewSchema = new mongoose.Schema<IInterview>(
  {
    candidateName: {
      type: String,
    },
    candidateEmail: {
      type: String,
      required: [true, "Please provide candidate email"],
    },
    type: {
      type: String,
      enum: Object.values(InterviewEnum),
      required: [true, "Please provide interview type"],
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Please provide job Id"],
    },
    transcript: [
      {
        _id: false,
        author: {
          type: String,
          required: [true, "Please provide the transcript author"],
        },
        message: {
          type: String,
          required: [true, "Please provide the transcript message"],
        },
      },
    ],
    status: {
      type: String,
      enum: Object.values(InterviewStatusEnum),
      default: InterviewStatusEnum.CREATED,
    },
    decision: {
      type: String,
      enum: Object.values(InterviewDecisionEnum),
      default: InterviewDecisionEnum.PENDING,
    },
    timeline: [
      {
        _id: false,
        event: {
          type: String,
          enum: Object.values(InterviewDecisionEnum),
          required: [true, "Please provide the event"],
        },
        timestamp: {
          type: Date,
          required: [true, "Please provide the timestamp"],
        },
      },
    ],
    tokenUsage: {
      completionTokens: { type: Number, default: 0 },
      promptTokens: { type: Number, default: 0 },
      totalTokens: { type: Number, default: 0 },
    },
  },
  { timestamps: true },
);

export const InterviewModel = mongoose.model<IInterview>(
  "Interview",
  InterviewSchema,
);
