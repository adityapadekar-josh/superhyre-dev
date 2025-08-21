"use client";

import { useState } from "react";
import { z } from "zod";

import {
  SequenceDataPointsFormSchema,
  SequenceDetailsFormSchema,
  SequenceQuestionsSchema,
} from "@/schemas/job.schemas";
import { SequenceDetailsForm } from "@/components/dashboard/sequences/SequenceDetailsForm";
import { SequenceQuestionsForm } from "@/components/dashboard/sequences/SequenceQuestionsForm";
import { SequenceDataPointsForm } from "@/components/dashboard/sequences/SequenceDataPointsForm";

export const CreateSequence = () => {
  const [step, setStep] = useState("step1");
  const [jobDetails, setJobDetails] =
    useState<z.infer<typeof SequenceDetailsFormSchema>>();
  const [jobQuestions, setJobQuestions] =
    useState<z.infer<typeof SequenceQuestionsSchema>>();
  const [jobDataPoints, setJobDataPoints] =
    useState<z.infer<typeof SequenceDataPointsFormSchema>>();

  return (
    <>
      {step === "step1" && (
        <SequenceDetailsForm
          setStep={setStep}
          setJobDetails={setJobDetails}
          jobDetails={jobDetails}
        />
      )}
      {step === "step2" && (
        <SequenceQuestionsForm
          setStep={setStep}
          jobDetails={jobDetails}
          jobQuestions={jobQuestions}
          setJobQuestions={setJobQuestions}
        />
      )}
      {step === "step3" && (
        <SequenceDataPointsForm
          jobDetails={jobDetails}
          jobQuestions={jobQuestions}
          jobDataPoints={jobDataPoints}
          setStep={setStep}
          setJobDataPoints={setJobDataPoints}
        />
      )}
    </>
  );
};
