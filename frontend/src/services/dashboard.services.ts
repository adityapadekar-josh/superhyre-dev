import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";
import { BasicChartDataPoint } from "@/types/chart.types";

export const fetchDashboardJobApplicationStats = async <
  T extends BasicChartDataPoint,
>(): Promise<AxiosResponse<CustomApiResponse<T[]>>> => {
  return await api.get("/dashboard/stats/job-application");
};

export const fetchDashboardInterviewStats = async <
  T extends BasicChartDataPoint,
>(): Promise<AxiosResponse<CustomApiResponse<T[]>>> => {
  return await api.get("/dashboard/stats/interview");
};
