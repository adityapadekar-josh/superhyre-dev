import { TokenUsage } from "@/types/chat-model.types";
import { TranscriptMessage } from "@/types/media.types";
import { QAPair } from "@/types/general.types";
import { JobStatusEnum, ReportEnum } from "@/lib/enums";
import { Interview, InterviewTimeline } from "@/types/interview.types";

export type VirtualInterviewQuestionScores = {
  accuracy: number;
  relevance: number;
  completeness: number;
};

export type VirtualInterviewQuestionReport = {
  question: string;
  feedback: string;
  improvements: string;
  scores: VirtualInterviewQuestionScores;
  totalScore: number;
};

export type DataPointReport = {
  question: string;
  result: string;
  feedback: string;
  preferredAnswer?: string;
};

export type Report = {
  _id: string;
  interview: string | Interview;
  overview: string;
  type: ReportEnum;
  overallScore: number;
  questions?: VirtualInterviewQuestionReport[];
  dataPoints?: DataPointReport[];
  tokenUsage?: TokenUsage;
  createdAt: Date;
  updatedAt: Date;
};

export type DetailedReport = {
  _id: string;
  overview: string;
  type: string;
  overallScore: number;
  questions: VirtualInterviewQuestionReport[];
  dataPoints: DataPointReport[];
  tokenUsage: TokenUsage;
  createdAt: Date;
  updatedAt: Date;
  interview: {
    _id: string;
    candidateName: string;
    candidateEmail: string;
    transcript: TranscriptMessage[];
    type: string;
    status: string;
    decision: string;
    timeline: InterviewTimeline[];
    tokenUsage: TokenUsage;
    createdAt: Date;
    updatedAt: Date;
  };
  job: {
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
    reportGenerationDataPoints: string[];
    dataCollectionPoints: QAPair[];
    status: JobStatusEnum;
  };
};

export type SimulationReports = {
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
};

export type JobReportsList = {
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
};
