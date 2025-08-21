import { z } from "zod";
// import { parsePhoneNumber } from "react-phone-number-input";

import {
  currencyOptions,
  durationOptions,
  employmentType,
  workSite,
} from "@/lib/sequence-options";

export const SequenceDetailsFormSchema = z.object({
  jobDescription: z
    .string()
    .min(100, { message: "Job description must be at least 100 characters" })
    .max(5000, { message: "Job description must not exceed 5000 characters" }),
  role: z
    .string()
    .min(1, { message: "Role is required" })
    .regex(/^[^_]+$/, { message: "Role should not contain underscores" }),
  requiredExperience: z
    .string()
    .min(1, { message: "Required experience is required" }),
  salary: z.object({
    currency: z.enum(currencyOptions, {
      errorMap: () => ({ message: "Please select a valid currency" }),
    }),
    value: z.string().regex(/^\d+(-\d+)?k?$/, {
      message: "Please enter a valid salary (e.g., 50k, 50000, 50k-70k)",
    }),
    duration: z.enum(durationOptions, {
      errorMap: () => ({ message: "Please select a valid duration" }),
    }),
  }),
  employmentType: z.enum(employmentType, {
    errorMap: () => ({ message: "Please select a valid employment type" }),
  }),
  location: z.string().min(1, { message: "Location is required" }),
  workSite: z.enum(workSite, {
    errorMap: () => ({ message: "Please select a valid work site option" }),
  }),
  benefits: z
    .array(
      z.object({
        value: z
          .string()
          .min(1, { message: "Benefit description is required" }),
      }),
    )
    .min(1, { message: "At least one benefit is required" }),
});

export const SequenceQuestionsSchema = z.object({
  questions: z
    .array(
      z.object({
        value: z.string().min(1, { message: "Question is required" }),
      }),
    )
    .min(1, { message: "At least one question is required" }),
});

export const SequenceDataPointsFormSchema = z.object({
  reportGenerationDataPoints: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
      disable: z.boolean().optional(),
    }),
  ),
  dataCollectionPoints: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    }),
  ),
});

export const JobApplicationSchema = z.object({
  candidateName: z.string().min(1, { message: "Full Name is required" }),
  candidateEmail: z.string().email({ message: "Invalid email address" }),
  phoneNumber: z
    .string()
    .regex(/^(\+\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/, {
      message: "Invalid phone number",
    })
    .refine((value) => value.startsWith("+"), {
      message: "Please include the country code (e.g., +1 for USA)",
    }),
  // phoneNumber: z.string().refine(
  //   (value) => {
  //     try {
  //       const phoneNumber = parsePhoneNumber(value);
  //       if (!phoneNumber) return false;
  //       return true;
  //       // eslint-disable-next-line @typescript-eslint/no-unused-vars
  //     } catch (error) {
  //       return false;
  //     }
  //   },
  //   { message: "Enter a valid Phone Number" },
  // ),
  resumeLink: z.string().url({ message: "Invalid resume link" }),
  coverLetter: z.string().min(1, { message: "Cover Letter is required" }),
});
