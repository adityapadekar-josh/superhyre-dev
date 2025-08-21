import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";
import { Organization } from "@/types/organization.types";

export const fetchOrganization = async (): Promise<
  AxiosResponse<CustomApiResponse<Organization>>
> => {
  return await api.get("/organization");
};

export const createOrganization = async (
  name: string,
  shortCode: string,
  description: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post("/organization", { name, shortCode, description });
};

export const updateOrganization = async (
  name: string,
  shortCode: string,
  description: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.put("/organization", { name, shortCode, description });
};
