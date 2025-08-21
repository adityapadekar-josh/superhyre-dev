import mongoose from "mongoose";

import { IReport } from "../types/report.types";
import { ReportEnum } from "../lib/enums";

const ReportSchema = new mongoose.Schema<IReport>(
  {
    interview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Interview",
      required: [true, "Please provide interview Id"],
    },
    overview: {
      type: String,
      required: [true, "Please provide overview"],
    },
    type: {
      type: String,
      enum: Object.values(ReportEnum),
      required: [true, "Please provide report type"],
    },
    overallScore: {
      type: Number,
      required: [true, "Please provide overall score"],
    },
    questions: [
      {
        _id: false,
        question: {
          type: String,
          required: [true, "Please provide question"],
        },
        feedback: {
          type: String,
          required: [true, "Please provide feedback"],
        },
        improvements: {
          type: String,
          required: [true, "Please provide improvements"],
        },
        scores: {
          accuracy: {
            type: Number,
            required: [true, "Please provide accuracy score"],
          },
          relevance: {
            type: Number,
            required: [true, "Please provide relevance score"],
          },
          completeness: {
            type: Number,
            required: [true, "Please provide completeness score"],
          },
        },
        totalScore: {
          type: Number,
          required: [true, "Please provide total score"],
        },
      },
    ],
    dataPoints: [
      {
        _id: false,
        question: {
          type: String,
          required: [true, "Please provide data point question"],
        },
        result: {
          type: String,
          required: [true, "Please provide data point result"],
        },
        feedback: {
          type: String,
          required: [true, "Please provide data point feedback"],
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

export const ReportModel = mongoose.model<IReport>("Report", ReportSchema);
