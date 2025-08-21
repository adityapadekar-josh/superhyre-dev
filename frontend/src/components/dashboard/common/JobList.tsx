"use client";

import { useRouter } from "next/navigation";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { Briefcase, Calendar, FileX, MapPin, Users } from "lucide-react";
import { AxiosError } from "axios";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { SimulationReports } from "@/types/report.types";
import { JobStatistics } from "@/types/job.types";
import * as JobServices from "@/services/job.services";
import * as SimulationServices from "@/services/simulation.services";
import { JobStatisticsSectionSkeleton } from "@/components/skeletons/ReportJobListSkeleton";
import { useRecoilValue } from "recoil";
import { UserAtom } from "@/atoms/auth.atoms";
import { UserRoleEnum } from "@/lib/enums";

type JobListProps = {
  type: "report" | "jobApplication";
};

export const JobList = ({ type }: JobListProps) => {
  console.log(type);
  const router = useRouter();

  const user = useRecoilValue(UserAtom);

  const {
    data: jobStatistics = [],
    error: jobStatisticsError,
    isLoading: isJobStatisticsLoading,
  }: UseQueryResult<JobStatistics[], Error> = useQuery({
    queryKey: ["jobStatistics"],
    queryFn: async (): Promise<JobStatistics[]> => {
      const { data } = await JobServices.fetchJobStatistics();

      return data.result;
    },
    refetchInterval: 60 * 1000,
    staleTime: 5 * 60 * 1000,
    enabled: user?.role !== UserRoleEnum.SIMULATION_USER,
  });

  const {
    data: simulationReports = [],
    error: simulationReportsError,
    isLoading: isSimulationReportsLoading,
  }: UseQueryResult<SimulationReports[], Error> = useQuery({
    queryKey: ["simulationReports"],
    queryFn: async (): Promise<SimulationReports[]> => {
      const { data } = await SimulationServices.fetchSimulationReports();

      return data.result;
    },
    refetchInterval: 60 * 1000,
    staleTime: 5 * 60 * 1000,
    enabled: type === "report" && user?.role === UserRoleEnum.SIMULATION_USER,
  });

  if (jobStatisticsError) {
    let errorMessage = "Something went wrong";
    if (
      jobStatisticsError instanceof AxiosError &&
      jobStatisticsError.response
    ) {
      errorMessage = jobStatisticsError.response.data.message;
    }
    toast.error(errorMessage);
  }

  if (simulationReportsError) {
    let errorMessage = "Something went wrong";
    if (
      simulationReportsError instanceof AxiosError &&
      simulationReportsError.response
    ) {
      errorMessage = simulationReportsError.response.data.message;
    }
    toast.error(errorMessage);
  }

  const isLoading = () =>
    user?.role === UserRoleEnum.SIMULATION_USER
      ? isSimulationReportsLoading
      : isJobStatisticsLoading;

  const dataToUse = () =>
    user?.role === UserRoleEnum.SIMULATION_USER
      ? simulationReports
      : jobStatistics;

  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="flex w-full flex-col space-y-[15px] ">
        {!isLoading() && dataToUse().length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
            <FileX size={64} className="text-gray-400 mb-6" />
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              No {type === "report" ? "Reports" : "Job Applications"} Available
            </h2>
            <p className="text-gray-500 text-center max-w-md">
              It looks like there aren&apos;t any{" "}
              {type === "report" ? "reports" : "job applications"} available at
              the moment. Check back later for updates.
            </p>
          </div>
        )}
        {isLoading() && <JobStatisticsSectionSkeleton />}
        {jobStatistics.map((job, index) => {
          return (
            <div
              key={index}
              className="card bg-white border rounded-lg border-black/10  flex items-center justify-between p-[15px] !font-bold font-satoshi"
            >
              <div className="basis-[30%] flex gap-[15px]">
                <div className="text-[20px] leading-[25px]">{job.role}</div>
              </div>

              <div className="flex flex-wrap gap-4 items-start justify-start w-[50%]">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Briefcase size={16} />
                  <span>{job.employmentType}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={16} />
                  <span>
                    {job.location} ({job.workSite})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users size={16} />
                  <span>
                    {type === "report" ? (
                      <>
                        Completed: {job.interviewStats.completed} / Attempted:{" "}
                        {job.interviewStats.attempted}
                      </>
                    ) : (
                      <>Applications: {job.applicationStats.count}</>
                    )}
                  </span>
                </div>
              </div>

              <Button
                variant={"sh2"}
                onClick={() =>
                  router.push(
                    `/${
                      type === "report" ? "reports/job" : "job-applications"
                    }/${job._id}`,
                  )
                }
              >
                View {type === "report" ? "Reports" : "Applications"}
              </Button>
            </div>
          );
        })}
        {
          simulationReports.map((report, index) => {
            return (
              <div
                key={index}
                className="bg-white border rounded-lg border-black/10 flex items-center justify-between p-[15px] !font-bold font-satoshi "
              >
                <div className="basis-[30%] flex gap-[15px]">
                  <div className="bg-black text-white text-[20px]  w-[50px] h-[50px] rounded-lg px-2 py-3 flex justify-center items-center">
                    {report.job.companyShortCode}
                  </div>
                  <div>
                    <div className="text-[20px] leading-[25px]">
                      {report.job.role}
                    </div>
                    <div className="text-[16px] text-[#737A9F] leading-[20px]">
                      {report.job.company}
                    </div>
                  </div>
                </div>

                <div className="score !font-inter font-[900] text-xl">
                  {report.overallScore}
                </div>
                <div className="score text-xl opacity-80 flex items-center gap-1">
                  <Calendar />
                  {new Date(report.createdAt).toLocaleString()}
                </div>

                <Button
                  variant={"sh2"}
                  onClick={() => router.push(`/reports/${report._id}`)}
                >
                  View Reports
                </Button>
              </div>
            );
          })}
      </div>
    </div>
  );
};
