import mongoose from "mongoose";

import { IJobApplication } from "../types/job.types";

const JobApplicationSchema = new mongoose.Schema<IJobApplication>(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Please provide job id"],
    },
    candidateName: {
      type: String,
      required: [true, "Full Name is required"],
    },
    candidateEmail: {
      type: String,
      required: [true, "Email is required"],
    },
    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
    },
    resumeLink: {
      type: String,
      required: [true, "Resume link is required"],
    },
    coverLetter: {
      type: String,
      required: [true, "Cover Letter is required"],
    },
    interview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Interview",
      required: [true, "Please provide interview id"],
    },
  },
  { timestamps: true },
);

export const JobApplicationJobModel = mongoose.model(
  "JobApplication",
  JobApplicationSchema,
);
