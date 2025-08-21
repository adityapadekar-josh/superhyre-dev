import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";
import { ActivityLog, EventLog, UsersListItem } from "@/types/admin.types";
import { PaginatedResult } from "@/types/general.types";
import { BasicChartDataPoint } from "@/types/chart.types";

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  organization: string,
  position: string,
  organizationWebsite: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post("/admin/register/user", {
    name,
    email,
    password,
    organization,
    position,
    organizationWebsite,
  });
};

export const fetchUsers = async (
  page: number = 1,
  search?: string,
  filter?: string,
): Promise<
  AxiosResponse<CustomApiResponse<PaginatedResult<UsersListItem>>>
> => {
  let queryString = `?page=${page}`;
  if (search) queryString += `&search=${search}`;
  if (filter) queryString += `&filter=${filter}`;

  return await api.get("/admin/user/all" + queryString);
};

export const fetchActivityLogs = async (
  page: number = 1,
  search?: string,
  filter?: string,
): Promise<AxiosResponse<CustomApiResponse<PaginatedResult<ActivityLog>>>> => {
  let queryString = `?page=${page}`;
  if (search) queryString += `&search=${search}`;
  if (filter) queryString += `&filter=${filter}`;

  return await api.get("/admin/log/activity" + queryString);
};

export const fetchEventLogs = async (
  page: number = 1,
  search?: string,
  filter?: string,
): Promise<AxiosResponse<CustomApiResponse<PaginatedResult<EventLog>>>> => {
  let queryString = `?page=${page}`;
  if (search) queryString += `&search=${search}`;
  if (filter) queryString += `&filter=${filter}`;

  return await api.get("/admin/log/event" + queryString);
};


export const fetchAdminDashboardUserStats = async <
  T extends BasicChartDataPoint,
>(): Promise<AxiosResponse<CustomApiResponse<T[]>>> => {
  return await api.get("/admin/stats/user");
};