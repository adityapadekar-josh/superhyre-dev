"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import { useRouter, usePathname } from "next/navigation";

import { api } from "@/config/axios.config";
import * as routes from "@/lib/routes";
import { UserRoleEnum } from "@/lib/enums";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import * as AuthServices from "@/services/auth.services";
import { AccessTokenAtom, UserAtom } from "@/atoms/auth.atoms";
import { OrganizationAtom } from "@/atoms/organization.atoms";

type AuthProviderProps = {
  children: React.ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useRecoilState(UserAtom);
  const setOrganization = useSetRecoilState(OrganizationAtom);
  const [accessToken, setAccessToken] = useRecoilState(AccessTokenAtom);
  const [loading, setLoading] = useState(true);

  const isLanding = pathname === routes.landingRoute;
  const isAuth = routes.authRoutes.includes(pathname);
  const isPublicAuth = routes.publicAuthRoutes.includes(pathname);
  const isProfile = pathname.startsWith(routes.profileRoutes);
  const isSettings = pathname.startsWith(routes.settingsRoutes);

  const isSimulation = pathname.startsWith(routes.simulationRoutes);
  const isReports = pathname.startsWith(routes.reportsRoutes);
  const isInterview = pathname.startsWith(routes.interviewRoutes);
  const isJobPosting = pathname.startsWith(routes.jobPostingRoutes);
  const isDashboard = pathname.startsWith(routes.dashboardRoutes);
  const isSequences = pathname.startsWith(routes.sequencesRoutes);
  const isJobApplications = pathname.startsWith(routes.jobApplicationsRoutes);
  const isOrganization = pathname.startsWith(routes.organizationRoutes);

  const simulationUserPaths = isSimulation || isReports || isInterview;
  const adminUserPaths = pathname.startsWith(routes.adminRoutes);
  const userPaths =
    isDashboard ||
    isSequences ||
    isJobApplications ||
    isReports ||
    isOrganization;

  useEffect(() => {
    if (
      isLanding ||
      isAuth ||
      isPublicAuth ||
      isProfile ||
      isSettings ||
      isInterview ||
      isJobPosting
    ) {
      return;
    }

    if (user) {
      if (user.role === UserRoleEnum.SIMULATION_USER && !simulationUserPaths) {
        router.push(routes.DEFAULT_SIMULATION_REDIRECT);
      } else if (user.role === UserRoleEnum.ADMIN && !adminUserPaths) {
        router.push(routes.DEFAULT_ADMIN_REDIRECT);
      } else if (user.role === UserRoleEnum.USER && !userPaths) {
        router.push(routes.DEFAULT_REDIRECT);
      }
    }
  }, [pathname, user, accessToken, router]);

  useEffect(() => {
    const getLoggedUser = async () => {
      try {
        const { data } = await AuthServices.getLoggedInUser();

        setUser(data.result.user);
        if (data.result.miscellaneousData.organization) {
          setOrganization(data.result.miscellaneousData.organization);
        }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getLoggedUser();
  }, []);

  useLayoutEffect(() => {
    const authRequestInterceptor = api.interceptors.request.use((config) => {
      config.headers.Authorization =
        !config.headers._retry && accessToken
          ? `Bearer ${accessToken}`
          : config.headers.Authorization;
      return config;
    });

    return () => {
      api.interceptors.request.eject(authRequestInterceptor);
    };
  }, [accessToken]);

  useEffect(() => {
    if (!accessToken) {
      setUser(null);
    }
  }, [pathname]);

  useLayoutEffect(() => {
    const authResponseInterceptor = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        if (
          error.response.status === 401 &&
          error.response.data.message === "Unauthorized"
        ) {
          try {
            const { data } = await AuthServices.refreshAccessToken();
            setAccessToken(data.result);

            originalRequest.headers.Authorization = `Bearer ${data.result}`;
            originalRequest._retry = true;
            return api(originalRequest);
          } catch (error) {
            setAccessToken(null);
            await AuthServices.logout();
            return Promise.reject(error);
          }
        }
        return Promise.reject(error);
      },
    );
    return () => {
      api.interceptors.response.eject(authResponseInterceptor);
    };
  }, []);

  return (
    <>
      {!loading ? (
        children
      ) : (
        <body>
          <LoadingScreen />
        </body>
      )}
    </>
  );
};
