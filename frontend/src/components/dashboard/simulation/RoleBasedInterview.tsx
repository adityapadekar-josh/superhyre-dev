"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { PlayCircle } from "lucide-react";
import { AxiosError } from "axios";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { SimulationJob } from "@/types/job.types";
import * as SimulationServices from "@/services/simulation.services";
import { SimulationJobList } from "@/components/dashboard/simulation/SimulationJobList";
import { SimulationJobDetails } from "@/components/dashboard/simulation/SimulationJobDetails";
import { SimulationJobListSkeleton } from "@/components/skeletons/SimulationJobListSkeleton";
import { SimulationJobDetailsSkeleton } from "@/components/skeletons/SimulationJobDetailsSkeleton";

export const RoleBasedInterview = () => {
  const router = useRouter();

  const {
    data: jobs = [],
    error,
    isLoading,
  }: UseQueryResult<SimulationJob[], Error> = useQuery({
    queryKey: ["simulationJobs"],
    queryFn: async (): Promise<SimulationJob[]> => {
      const { data } = await SimulationServices.fetchSimulationJobs();

      return data.result;
    },
    staleTime: Infinity,
  });

  const [isStartInterviewPending, startInterviewTransition] = useTransition();

  const [selectedJob, setSelectedJob] = useState<SimulationJob>();

  const startInterview = async () => {
    startInterviewTransition(async () => {
      try {
        const { data } = await SimulationServices.createSimulationInterview(
          selectedJob?._id as string,
        );

        router.push(`/interview/${data.result}`);
      } catch (error) {
        let errorMessage = "Failed to fetch credits";
        if (error instanceof AxiosError && error.response) {
          errorMessage = error.response.data.message;
        }
        toast.error(errorMessage);
      }
    });
  };

  if (error) {
    let errorMessage = "Failed to fetch credits";
    if (error instanceof AxiosError && error.response) {
      errorMessage = error.response.data.message;
    }
    toast.error(errorMessage);
  }

  useEffect(() => {
    if (jobs) {
      setSelectedJob(jobs[0]);
    }
  }, [jobs]);

  return (
    <main className="flex flex-1 h-full">
      <div className="basis-1/3 min-w-[390px] border-r p-[25px]">
        {isLoading ? (
          <SimulationJobListSkeleton />
        ) : (
          <SimulationJobList
            jobs={jobs}
            selectedJob={selectedJob}
            setSelectedJob={setSelectedJob}
          />
        )}
      </div>
      <div className="basis-full bg-[#F7F9FB] p-[25px]">
        {isLoading && <SimulationJobDetailsSkeleton />}
        {selectedJob && (
          <>
            <SimulationJobDetails job={selectedJob} />

            <Button
              variant={"sh2"}
              className="mt-[28px]"
              onClick={startInterview}
              isLoading={isStartInterviewPending}
            >
              <PlayCircle className="h-4 w-4" />
              Start Interview
            </Button>
          </>
        )}
      </div>
    </main>
  );
};
