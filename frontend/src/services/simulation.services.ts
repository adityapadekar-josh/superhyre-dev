import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";
import { SimulationReports } from "@/types/report.types";
import { SimulationJob } from "@/types/job.types";
import { InterviewEnum, JobStatusEnum } from "@/lib/enums";

export const fetchSimulationJobs = async (
  status?: JobStatusEnum,
): Promise<AxiosResponse<CustomApiResponse<SimulationJob[]>>> => {
  if (status) {
    return await api.get(`/simulation/job/all?status=${status}`);
  }
  return await api.get("/simulation/job/all");
};

export const createSimulationInterview = async (
  jobId: string,
): Promise<AxiosResponse<CustomApiResponse<string>>> => {
  return await api.post("/simulation/interview", {
    jobId,
    type: InterviewEnum.SIMULATION_VIRTUAL,
  });
};

export const fetchSimulationReports = async (): Promise<
  AxiosResponse<CustomApiResponse<SimulationReports[]>>
> => {
  return api.get("/simulation/reports");
};
