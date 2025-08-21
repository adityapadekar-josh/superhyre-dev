import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";
import { User } from "@/types/auth.types";
import { Organization } from "@/types/organization.types";

export const login = async (
  email: string,
  password: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post("/auth/login", { email, password });
};

export const signup = async (
  name: string,
  email: string,
  password: string,
  organization: string,
  position: string,
  organizationWebsite: string,
  referralCode?: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post("/auth/signup", {
    name,
    email,
    password,
    organization,
    position,
    organizationWebsite,
    referralCode,
  });
};

export const logout = async (): Promise<
  AxiosResponse<CustomApiResponse<undefined>>
> => {
  return await api.post("/auth/logout");
};

export const verifyEmail = async (
  token: string,
): Promise<AxiosResponse<CustomApiResponse<undefined>>> => {
  return await api.post("/auth/verify-email", { token });
};

export const getLoggedInUser = async (): Promise<
  AxiosResponse<
    CustomApiResponse<{
      user: User;
      miscellaneousData: { organization?: Organization };
    }>
  >
> => {
  return await api.get("/auth/me");
};

export const refreshAccessToken = async (): Promise<
  AxiosResponse<CustomApiResponse<string>>
> => {
  return await api.post("/auth/access-token/refresh");
};

export const fetchCredits = async (): Promise<
  AxiosResponse<CustomApiResponse<number>>
> => {
  return await api.get("/auth/credits");
};
