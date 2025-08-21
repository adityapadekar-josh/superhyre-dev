import { Document, ObjectId } from "mongoose";

import { IInterview, TInterviewTimeline } from "./interview.types";
import { TTokenUsage } from "./chat-model.types";
import { TTranscriptMessage } from "./media.types";
import { TQAPair } from "./general.types";
import { InterviewEnum, InterviewStatusEnum, JobStatusEnum, ReportEnum } from "../lib/enums";

export type TVirtualInterviewQuestionScores = {
  accuracy: number;
  relevance: number;
  completeness: number;
};

export type TVirtualInterviewQuestionReport = {
  question: string;
  feedback: string;
  improvements: string;
  scores: TVirtualInterviewQuestionScores;
  totalScore: number;
};

export type TDataPointReport = {
  question: string;
  result: string;
  feedback: string;
  preferredAnswer?: string;
};

export interface IReport extends Document {
  interview: ObjectId | IInterview;
  overview: string;
  type: ReportEnum;
  overallScore: number;
  questions: TVirtualInterviewQuestionReport[];
  dataPoints: TDataPointReport[];
  tokenUsage: TTokenUsage;
  createdAt: Date;
  updatedAt: Date;
}

export interface IDetailedReport {
  _id: ObjectId;
  overview: string;
  type: string;
  overallScore: number;
  questions: TVirtualInterviewQuestionReport[];
  dataPoints: TDataPointReport[];
  tokenUsage: TTokenUsage;
  createdAt: Date;
  updatedAt: Date;
  interview: {
    _id: ObjectId;
    candidateName: string;
    candidateEmail: string;
    transcript: TTranscriptMessage[];
    type: string;
    status: string;
    decision: string;
    timeline: TInterviewTimeline[];
    tokenUsage: TTokenUsage;
    createdAt: Date;
    updatedAt: Date;
  };
  job: {
    _id: ObjectId;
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
    reportGenerationDataPoints: string[];
    dataCollectionPoints: TQAPair[];
    status: JobStatusEnum;
  };
}

export interface ISimulationReports {
  _id: string;
  type: string;
  overallScore: number;
  createdAt: Date;
  updatedAt: Date;
  interview: string;
  job: {
    _id: string;
    role: string;
    company: string;
    companyShortCode: string;
  };
}

export interface IJobReportsList {
  _id: string;
  type: string;
  overallScore: number;
  interview: {
    _id: string;
    candidateName: string;
    candidateEmail: string;
    decision: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface IJobInterviewQueueReportList {
   _id: string;
  candidateName?: string;
  candidateEmail: string;
  type: InterviewEnum;
  status: InterviewStatusEnum;
  createdAt: Date;
  updatedAt: Date;
}
