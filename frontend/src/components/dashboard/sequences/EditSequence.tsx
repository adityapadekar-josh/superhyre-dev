"use client";

import { useEffect, useState } from "react";
import { z } from "zod";

import {
  SequenceDataPointsFormSchema,
  SequenceDetailsFormSchema,
  SequenceQuestionsSchema,
} from "@/schemas/job.schemas";
import { SequenceDetailsForm } from "@/components/dashboard/sequences/SequenceDetailsForm";
import { SequenceQuestionsForm } from "@/components/dashboard/sequences/SequenceQuestionsForm";
import { SequenceDataPointsForm } from "@/components/dashboard/sequences/SequenceDataPointsForm";
import * as JobServices from "@/services/job.services";
import { AxiosError } from "axios";
import { toast } from "sonner";

interface Props {
  id: string;
}

export const EditSequence = ({ id }: Props) => {
  const [step, setStep] = useState("");
  const [jobDetails, setJobDetails] =
    useState<z.infer<typeof SequenceDetailsFormSchema>>();
  const [jobQuestions, setJobQuestions] =
    useState<z.infer<typeof SequenceQuestionsSchema>>();
  const [jobDataPoints, setJobDataPoints] =
    useState<z.infer<typeof SequenceDataPointsFormSchema>>();

  const getJob = async () => {
    try {
      const { data } = await JobServices.fetchJob(id, true);

      const job = data.result;

      const benefits = job.benefits
        ? job.benefits?.map((benefit: string) => ({
            value: benefit,
          }))
        : [];

      setJobDetails({
        jobDescription: job.jobDescription,
        role: job.role,
        requiredExperience: job.requiredExperience,
        salary: job.salary,
        employmentType: job.employmentType,
        location: job.location,
        workSite: job.workSite,
        benefits: benefits,
      });

      const questions = job.questions
        ? job.questions!.map((item: string) => {
            return { value: item };
          })
        : [];

      setJobQuestions({ questions });

      const updatedReportGenerationDataPointsArray =
        job.reportGenerationDataPoints
          ? job.reportGenerationDataPoints.map((item: string) => ({
              label: item,
              value: item,
            }))
          : [];

      setJobDataPoints({
        reportGenerationDataPoints:
          updatedReportGenerationDataPointsArray.length !== 0
            ? updatedReportGenerationDataPointsArray
            : [],
        dataCollectionPoints:
          job.dataCollectionPoints && job.dataCollectionPoints.length !== 0
            ? job.dataCollectionPoints
            : [],
      });
      setStep("step1");
    } catch (error) {
      let errorMessage = "Failed to fetch job";
      if (error instanceof AxiosError && error.response) {
        errorMessage = error.response.data.message;
      }
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    getJob();
  }, []);

  return (
    <div className="bg-white">
      {step === "step1" && (
        <SequenceDetailsForm
          setStep={setStep}
          setJobDetails={setJobDetails}
          jobDetails={jobDetails}
          isEdit
        />
      )}
      {step === "step2" && (
        <SequenceQuestionsForm
          isEdit
          setStep={setStep}
          jobDetails={jobDetails}
          jobQuestions={jobQuestions}
          setJobQuestions={setJobQuestions}
        />
      )}
      {step === "step3" && (
        <SequenceDataPointsForm
          id={id}
          isEdit
          jobDetails={jobDetails}
          jobQuestions={jobQuestions}
          jobDataPoints={jobDataPoints}
          setStep={setStep}
          setJobDataPoints={setJobDataPoints}
        />
      )}
    </div>
  );
};
