import { Document, ObjectId } from "mongoose";

import { TQAPair } from "./general.types";
import { IUser } from "./user.types";
import { JobStatusEnum } from "../lib/enums";
import { IInterview } from "./interview.types";

export interface IJob extends Document {
  jobDescription: string;
  role: string;
  requiredExperience: string;
  salary: {
    currency: string;
    value: string;
    duration: string;
  };
  employmentType: string;
  location: string;
  workSite: string;
  benefits: string[];
  questions: string[];
  reportGenerationDataPoints: string[];
  dataCollectionPoints: TQAPair[];
  status: JobStatusEnum;
  published: boolean;
  createdBy: ObjectId | IUser;
  createdAt: Date;
  updatedAt: Date;
  __t?: string;
}

export interface ISimulationJob extends IJob {
  company: string;
  companyShortCode: string;
  companyDescription: string;
}

export interface IJobStatistics {
  _id: string;
  role: string;
  employmentType: string;
  location: string;
  workSite: string;
  interviewStats: {
    attempted: number;
    completed: number;
    terminated: number;
    pendingCount: number;
    shortlistedCount: number;
    rejectedCount: number;
  };
  applicationStats: {
    count: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface IJobApplication extends Document {
  job: ObjectId | IJob;
  candidateName: string;
  candidateEmail: string;
  phoneNumber: string;
  resumeLink: string;
  coverLetter: string;
  interview: ObjectId | IInterview;
  createdAt: Date;
  updatedAt: Date;
}
