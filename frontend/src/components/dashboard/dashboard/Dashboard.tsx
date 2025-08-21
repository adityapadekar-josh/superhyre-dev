"use client";

import { useEffect } from "react";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { useQuery, UseQueryResult } from "@tanstack/react-query";

import { BarGraph } from "@/components/ui/charts/bar-graph";

import { BarGraphSkeleton } from "@/components/skeletons/BarGraphSkeleton";
import { BasicChartDataPoint } from "@/types/chart.types";
import * as DashboardServices from "@/services/dashboard.services";
import { ClipboardList, UserRoundPen } from "lucide-react";

export const Dashboard = () => {
  const {
    data: jobApplicationStatistics,
    error: jobApplicationStatisticsError,
    isLoading: jobApplicationStatisticsLoading,
  }: UseQueryResult<BasicChartDataPoint[], Error> = useQuery({
    queryKey: ["job-application-statistics"],
    queryFn: async (): Promise<BasicChartDataPoint[]> => {
      const { data } =
        await DashboardServices.fetchDashboardJobApplicationStats<BasicChartDataPoint>();
      return data.result;
    },
    refetchInterval: 20 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  const {
    data: interviewStatistics,
    error: interviewStatisticsError,
    isLoading: interviewStatisticsLoading,
  }: UseQueryResult<BasicChartDataPoint[], Error> = useQuery({
    queryKey: ["interview-statistics"],
    queryFn: async (): Promise<BasicChartDataPoint[]> => {
      const { data } =
        await DashboardServices.fetchDashboardInterviewStats<BasicChartDataPoint>();
      return data.result;
    },
    refetchInterval: 20 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  const handleError = (error: Error | null, category: string) => {
    if (error) {
      let errorMessage = `Failed to fetch ${category} statistics`;
      if (error instanceof AxiosError && error.response) {
        errorMessage = error.response.data.message;
      }
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    handleError(jobApplicationStatisticsError, "job application");
    handleError(interviewStatisticsError, "interview");
  }, [jobApplicationStatisticsError, interviewStatisticsError]);

  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-[15px] !font-bold font-satoshi">
        {jobApplicationStatisticsLoading ? (
          <BarGraphSkeleton />
        ) : (
          <BarGraph
            title="Job Applications"
            icon={ClipboardList}
            data={jobApplicationStatistics}
            error={!!jobApplicationStatisticsError}
          />
        )}
        {interviewStatisticsLoading ? (
          <BarGraphSkeleton />
        ) : (
          <BarGraph
            title="Interviews Attempted"
            icon={UserRoundPen}
            data={interviewStatistics}
            error={!!interviewStatisticsError}
            barFillColor="#82ca9d"
          />
        )}
      </div>
    </div>
  );
};
