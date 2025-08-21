"use client";

import { useEffect, useState, useTransition } from "react";

import { LoadingScreen } from "@/components/common/LoadingScreen";
import { PreInterviewScreen } from "@/components/interview/PreInterviewScreen";
import { VirtualInterview } from "@/components/interview/VirtualInterview";
import { ThankYou } from "@/components/common/ThankYou";
import { ErrorCard } from "@/components/common/ErrorCard";

import * as JobServices from "@/services/job.services";
import * as InterviewServices from "@/services/interview.services";
import { Interview } from "@/types/interview.types";
import { Job } from "@/types/job.types";
import { InterviewStatusEnum, InterviewTimelineEventEnum } from "@/lib/enums";

interface Props {
  id: string;
}

export const InterviewLayout = ({ id }: Props) => {
  const [isPending, startTransition] = useTransition();

  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [interview, setInterview] = useState<Interview>();
  const [job, setJob] = useState<Job>();
  const [isInterviewStarted, setIsInterviewStarted] = useState(false);
  const [isInterviewCompleted, setIsInterviewCompleted] = useState(false);

  const prepareInterview = async () => {
    startTransition(async () => {
      try {
        const interviewResponse = await InterviewServices.fetchInterview(id);
        const interviewData = interviewResponse.data.result;

        const updatedAt = new Date(interviewData.updatedAt);
        const halfHourAgo = new Date(Date.now() - 30 * 60 * 1000);
        if (
          interviewData.status === InterviewStatusEnum.COMPLETED ||
          interviewData.status === InterviewStatusEnum.TERMINATED
        ) {
          setErrorMessage("Interview attempted already");
          setError(true);
          return;
        } else if (
          (interviewData.status === InterviewStatusEnum.INITIATED ||
            interviewData.status === InterviewStatusEnum.STARTED) &&
          updatedAt < halfHourAgo
        ) {
          await InterviewServices.terminateInterview(id);
          await InterviewServices.updateInterviewTimeline(
            id,
            InterviewTimelineEventEnum.INTERVIEW_TERMINATED,
            new Date(),
          );
          setErrorMessage("Interview attempted already");
          setError(true);
          return;
        }

        setInterview(interviewData);

        const jobResponse = await JobServices.fetchJobForInterview(
          interviewData.job as string,
        );

        setJob(jobResponse.data.result);

        await new Promise((resolve) => setTimeout(resolve, 5000));

        if (interviewData.status === InterviewStatusEnum.STARTED) {
          setIsInterviewStarted(true);
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        setErrorMessage(
          "The interview preparation cannot be completed. Please attempt again or get in touch with the job provider for further assistance.",
        );
        setError(true);
      }
    });
  };

  useEffect(() => {
    prepareInterview();
  }, []);

  return (
    <>
      {!error ? (
        <>
          {!isInterviewStarted ? (
            <PreInterviewScreen
              interview={interview!}
              setInterview={setInterview}
              setIsInterviewStarted={setIsInterviewStarted}
              setError={setError}
              setErrorMessage={setErrorMessage}
            />
          ) : !isInterviewCompleted ? (
            <VirtualInterview
              interview={interview!}
              job={job!}
              setIsInterviewCompleted={setIsInterviewCompleted}
              setError={setError}
              setErrorMessage={setErrorMessage}
            />
          ) : (
            <ThankYou
              title="Interview Completed"
              description="You can now leave or close this page."
            />
          )}
        </>
      ) : (
        <div className="bg-background min-h-screen w-screen flex justify-center items-center">
          <ErrorCard title="Something went wrong" description={errorMessage} />
        </div>
      )}

      {isPending && <LoadingScreen />}
    </>
  );
};
