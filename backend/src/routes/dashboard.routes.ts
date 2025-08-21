import { Router } from "express";

import * as dashboardController from "../controllers/dashboard.controller";
import { protect, authorize } from "../middlewares";
import { UserRoleEnum } from "../lib/enums";

export const dashboardRouter = Router();

dashboardRouter.get(
  "/stats/job-application",
  protect,
  authorize(UserRoleEnum.USER),
  dashboardController.fetchDashboardJobApplicationStats,
);

dashboardRouter.get(
  "/stats/interview",
  protect,
  authorize(UserRoleEnum.USER),
  dashboardController.fetchDashboardInterviewStats,
);
