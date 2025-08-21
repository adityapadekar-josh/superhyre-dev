import mongoose from "mongoose";

import { IAIServiceTokenUsage } from "../types/user.types";

const AIServiceTokenUsageSchema = new mongoose.Schema<IAIServiceTokenUsage>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Please provide user Id"],
    },
    questionGeneration: {
      completionTokens: { type: Number, default: 0 },
      promptTokens: { type: Number, default: 0 },
      totalTokens: { type: Number, default: 0 },
    },
    interview: {
      completionTokens: { type: Number, default: 0 },
      promptTokens: { type: Number, default: 0 },
      totalTokens: { type: Number, default: 0 },
    },
    report: {
      completionTokens: { type: Number, default: 0 },
      promptTokens: { type: Number, default: 0 },
      totalTokens: { type: Number, default: 0 },
    },
  },
  { timestamps: true },
);

export const AIServiceTokenUsageModel = mongoose.model<IAIServiceTokenUsage>(
  "AIServiceTokenUsage",
  AIServiceTokenUsageSchema,
);
