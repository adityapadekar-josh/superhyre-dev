import { Router } from "express";

import * as reportController from "../controllers/report.controller";
import { requestValidator, protect, authorize } from "../middlewares";
import * as generalValidator from "../validators/general.validator";
import * as reportValidator from "../validators/report.validator";
import { UserRoleEnum } from "../lib/enums";

export const reportRouter = Router();

reportRouter.post(
  "/virtual",
  requestValidator.requestBody(
    reportValidator.GenerateVirtualInterviewReportSchema,
  ),
  reportController.generateReportForVirtualInterview,
);

reportRouter.get(
  "/job/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  reportController.fetchReportsForJob,
);

reportRouter.get(
  "/:id",
  protect,
  authorize(UserRoleEnum.SIMULATION_USER, UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  reportController.fetchDetailedReport,
);

reportRouter.get(
  "/interview-queue/job/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  reportController.fetchInterviewQueueReportForJob,
);
