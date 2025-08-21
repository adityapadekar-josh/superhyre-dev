import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";
import {
  JobApplication,
  Job,
  JobStatistics,
  SimulationJob,
} from "@/types/job.types";
import { InterviewEnum, JobStatusEnum } from "@/lib/enums";
import { Organization } from "@/types/organization.types";
import { PaginatedResult } from "@/types/general.types";

export const fetchJobs = async (
  status?: JobStatusEnum,
): Promise<AxiosResponse<CustomApiResponse<Job[]>>> => {
  if (status) {
    return await api.get(`/job/all?status=${status}`);
  }

  return await api.get("/job/all");
};

export const fetchJob = async (
  jobId: string,
  questions?: boolean,
): Promise<AxiosResponse<CustomApiResponse<Job>>> => {
  if (questions) {
    return await api.get(`/job/${jobId}?questions=true`);
  }
  return await api.get(`/job/${jobId}`);
};

export const fetchJobForInterview = async (
  jobId: string,
): Promise<AxiosResponse<CustomApiResponse<Job | SimulationJob>>> => {
  return await api.get(`/job/interview/${jobId}`);
};

export const generateQuestionWithAi = async (
  roleName: string,
  jobDescription: string,
  requiredExperience: string,
): Promise<AxiosResponse<CustomApiResponse<string>>> => {
  return await api.post("/job/generate-question/ai", {
    roleName,
    jobDescription,
    requiredExperience,
  });
};

export const createJob = async (
  payload: Partial<Job>,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post("/job", payload);
};

export const updateJob = async (
  jobId: string,
  payload: Partial<Job>,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.put(`/job/${jobId}`, payload);
};

export const fetchJobStatistics = async (
  status?: JobStatusEnum,
): Promise<AxiosResponse<CustomApiResponse<JobStatistics[]>>> => {
  if (status) {
    return await api.get(`/job/statistics?status=${status}`);
  }
  return await api.get("/job/statistics");
};

export const sendJobInterviewInvites = async (
  jobId: string,
  emails: string[],
  type: InterviewEnum.TECHNICAL | InterviewEnum.VIRTUAL,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/job/interview/invites/${jobId}`, { emails, type });
};

export const publishJob = async (
  jobId: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/job/publish/${jobId}`);
};

export const unpublishJob = async (
  jobId: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/job/unpublish/${jobId}`);
};

export const fetchPublishedJob = async (
  company: string,
  role: string,
  id: string,
): Promise<
  AxiosResponse<CustomApiResponse<{ organization: Organization; job: Job }>>
> => {
  return await api.get(`/job/published/${company}/${role}/${id}`);
};

export const applyForJob = async (
  jobId: string,
  candidateName: string,
  candidateEmail: string,
  phoneNumber: string,
  resumeLink: string,
  coverLetter: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post(`/job/application/process/${jobId}`, {
    candidateName,
    candidateEmail,
    phoneNumber,
    resumeLink,
    coverLetter,
  });
};

export const fetchJobApplications = async (
  id: string,
  page: number = 1,
  search?: string,
  filter?: string,
): Promise<
  AxiosResponse<CustomApiResponse<PaginatedResult<JobApplication>>>
> => {
  let queryString = `?page=${page}`;
  if (search) queryString += `&search=${search}`;
  if (filter) queryString += `&filter=${filter}`;

  return await api.get(`/job/application/${id}` + queryString);
};
