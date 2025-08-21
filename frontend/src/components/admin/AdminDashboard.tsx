"use client";

import { useEffect } from "react";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { useQuery, UseQueryResult } from "@tanstack/react-query";

import { BarGraph } from "@/components/ui/charts/bar-graph";

import { BarGraphSkeleton } from "@/components/skeletons/BarGraphSkeleton";
import { BasicChartDataPoint } from "@/types/chart.types";
import * as AdminServices from "@/services/admin.services";
import { Users } from "lucide-react";

export const AdminDashboard = () => {
  const {
    data: userStatistics,
    error: userStatisticsError,
    isLoading: userStatisticsLoading,
  }: UseQueryResult<BasicChartDataPoint[], Error> = useQuery({
    queryKey: ["user-statistics"],
    queryFn: async (): Promise<BasicChartDataPoint[]> => {
      const { data } =
        await AdminServices.fetchAdminDashboardUserStats<BasicChartDataPoint>();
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
    handleError(userStatisticsError, "user");
  }, [userStatisticsError]);

  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-[15px] !font-bold font-satoshi">
        {userStatisticsLoading ? (
          <BarGraphSkeleton />
        ) : (
          <BarGraph
            title="Job Applications"
            icon={Users}
            data={userStatistics}
            error={!!userStatisticsError}
          />
        )}
      </div>
    </div>
  );
};
