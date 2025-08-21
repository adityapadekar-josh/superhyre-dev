import Joi from "joi";
import {
  InterviewDecisionEnum,
  InterviewEnum,
  JobStatusEnum,
} from "../lib/enums";
import { SearchSchema } from "./general.validator";

export const SearchJobSchema = SearchSchema.concat(
  Joi.object({
    filter: Joi.string()
      .trim()
      .valid(...["candidateName", "candidateEmail"])
      .optional(),
    decision: Joi.string()
      .trim()
      .valid(...Object.keys(InterviewDecisionEnum))
      .optional(),
    status: Joi.string()
      .trim()
      .valid(...Object.values(JobStatusEnum))
      .optional(),
    questions: Joi.string().trim().optional(),
  }),
);

export const QuestionGenerationSchema = Joi.object({
  roleName: Joi.string().trim().required(),
  jobDescription: Joi.string().trim().required(),
  requiredExperience: Joi.string().trim().required(),
});

export const JobSchema = Joi.object({
  jobDescription: Joi.string().trim().required(),
  role: Joi.string().trim().required(),
  requiredExperience: Joi.string().trim().required(),
  salary: Joi.object({
    currency: Joi.string().trim().required(),
    value: Joi.string().trim().required(),
    duration: Joi.string().trim().required(),
  }),
  employmentType: Joi.string()
    .trim()
    .valid("Full-Time", "Part-Time", "Contract", "Internship")
    .required(),
  location: Joi.string().trim().required(),
  workSite: Joi.string().trim().valid("On-Site", "Remote", "Hybrid").required(),
  benefits: Joi.array().items(Joi.string().trim()).required(),
  questions: Joi.array().items(Joi.string().trim()).required(),
  reportGenerationDataPoints: Joi.array().items(Joi.string().trim()).required(),
  dataCollectionPoints: Joi.array()
    .items(
      Joi.object({
        question: Joi.string().trim().required(),
        answer: Joi.string().trim().required(),
      }),
    )
    .required(),
});

export const SendJobInterviewInvites = Joi.object({
  emails: Joi.array().items(Joi.string().trim().email()).required(),
  type: Joi.string()
    .trim()
    .valid(InterviewEnum.VIRTUAL, InterviewEnum.TECHNICAL)
    .required(),
});

export const JobApplicationSchema = Joi.object({
  candidateName: Joi.string().trim().required(),
  candidateEmail: Joi.string().trim().email().required(),
  phoneNumber: Joi.string()
    .trim()
    .pattern(/^\+?\d{1,4}\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/)
    .required(),
  resumeLink: Joi.string().trim().uri().required(),
  coverLetter: Joi.string().trim().required(),
});

export const SearchJobApplicationSchema = SearchSchema.concat(
  Joi.object({
    filter: Joi.string()
      .trim()
      .valid(...["candidateName", "candidateEmail", "phoneNumber"])
      .optional(),
  }),
);
