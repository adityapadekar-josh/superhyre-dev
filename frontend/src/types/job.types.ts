import { JobStatusEnum } from "@/lib/enums";
import { Interview } from "@/types/interview.types";

export type Job = {
  _id: string;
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
  benefits?: string[];
  questions?: string[];
  reportGenerationDataPoints?: string[];
  dataCollectionPoints?: {
    question: string;
    answer: string;
  }[];
  status?: JobStatusEnum;
  published?: boolean;
  createdBy?: string;
  createdAt?: Date;
  updatedAt?: Date;
  __t?: string;
};

export type SimulationJob = Job & {
  company: string;
  companyShortCode: string;
  companyDescription: string;
};

export type JobStatistics = {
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
};

export type JobApplication = {
  _id: string;
  job: string | Job;
  candidateName: string;
  candidateEmail: string;
  phoneNumber: string;
  resumeLink: string;
  coverLetter: string;
  interview: string | Interview;
  createdAt: Date;
  updatedAt: Date;
};
