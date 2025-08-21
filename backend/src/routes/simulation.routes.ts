import { Router } from "express";

import * as simulationController from "../controllers/simulation.controller";
import { requestValidator, protect, authorize } from "../middlewares";
import * as generalValidator from "../validators/general.validator";
import * as jobValidator from "../validators/job.validator";
import * as simulationValidator from "../validators/simulation.validator";
import { UserRoleEnum } from "../lib/enums";

export const simulationRouter = Router();

simulationRouter.get(
  "/job/all",
  protect,
  authorize(UserRoleEnum.SIMULATION_USER),
  requestValidator.requestQuery(jobValidator.SearchJobSchema),
  simulationController.fetchSimulationJobs,
);

simulationRouter.post(
  "/interview",
  protect,
  authorize(UserRoleEnum.SIMULATION_USER),
  requestValidator.requestBody(
    simulationValidator.CreateSimulationInterviewSchema,
  ),
  simulationController.createSimulationInterview,
);

simulationRouter.get(
  "/reports",
  protect,
  authorize(UserRoleEnum.SIMULATION_USER),
  simulationController.fetchSimulationReports,
);
