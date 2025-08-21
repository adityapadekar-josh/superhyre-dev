import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";
import { PromptContent } from "@/types/chat-model.types";
import { DetailedReport, JobReportsList } from "@/types/report.types";
import { InterviewDecisionEnum } from "@/lib/enums";
import { PaginatedResult } from "@/types/general.types";

export const generateReportForVirtualInterview = async (
  interviewId: string,
  questions: string[],
  promptContent: PromptContent,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return api.post("/report/virtual", { interviewId, questions, promptContent });
};

export const fetchReportsForJob = async (
  jobId: string,
  decision: InterviewDecisionEnum,
  page: number = 1,
  search?: string,
  filter?: string,
): Promise<
  AxiosResponse<
    CustomApiResponse<PaginatedResult<JobReportsList>>
  >
> => {
  let queryString = `?page=${page}`;
  if (search) queryString += `&search=${search}`;
  if (filter) queryString += `&filter=${filter}`;
  if (decision) queryString += `&decision=${decision}`;

  return api.get(`/report/job/${jobId}` + queryString);
};

export const fetchDetailedReport = async (
  id: string,
): Promise<AxiosResponse<CustomApiResponse<DetailedReport>>> => {
  return api.get(`/report/${id}`);
};
