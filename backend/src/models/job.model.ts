import mongoose from "mongoose";

import { IJob } from "../types/job.types";
import { JobStatusEnum } from "../lib/enums";

const JobSchema = new mongoose.Schema<IJob>(
  {
    jobDescription: {
      type: String,
      required: [true, "Please provide job description"],
    },
    role: {
      type: String,
      required: [true, "Please provide job role"],
    },
    requiredExperience: {
      type: String,
      required: [true, "Please provide required experience"],
    },
    salary: {
      currency: {
        type: String,
        required: [true, "Please provide salary currency"],
      },
      value: {
        type: String,
        required: [true, "Please provide salary value"],
      },
      duration: {
        type: String,
        required: [true, "Please provide salary duration"],
      },
    },
    employmentType: {
      type: String,
      required: [true, "Please provide employment type"],
    },
    location: {
      type: String,
      required: [true, "Please provide job location"],
    },
    workSite: {
      type: String,
      required: [true, "Please provide work site information"],
    },
    benefits: {
      type: [String],
      required: [true, "Please provide benefits"],
    },
    questions: {
      type: [String],
      required: [true, "Please provide interview questions"],
    },
    reportGenerationDataPoints: {
      type: [String],
      required: [true, "Please provide report generation data points"],
    },
    dataCollectionPoints: [
      {
        _id: false,
        question: {
          type: String,
          required: [
            true,
            "Please provide data collection data point question",
          ],
        },
        answer: {
          type: String,
          required: [true, "Please provide data collection data point answer"],
        },
      },
    ],
    status: {
      type: String,
      enum: Object.values(JobStatusEnum),
      default: JobStatusEnum.OPEN,
    },
    published: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Please provide creator"],
    },
  },
  { timestamps: true },
);

export const JobModel = mongoose.model<IJob>("Job", JobSchema);
