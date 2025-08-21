import { Router } from "express";

import * as interviewController from "../controllers/interview.controller";
import { requestValidator, protect, authorize } from "../middlewares";
import * as generalValidator from "../validators/general.validator";
import * as interviewValidator from "../validators/interview.validator";
import { UserRoleEnum } from "../lib/enums";

export const interviewRouter = Router();

interviewRouter.get(
  "/:id",
  requestValidator.requestParams(generalValidator.IdSchema),
  interviewController.fetchInterview,
);

interviewRouter.post(
  "/initiate/:id",
  requestValidator.requestParams(generalValidator.IdSchema),
  requestValidator.requestBody(interviewValidator.InitiateInterviewSchema),
  interviewController.initiateInterview,
);

interviewRouter.post(
  "/start/:id",
  requestValidator.requestParams(generalValidator.IdSchema),
  interviewController.startInterview,
);

interviewRouter.post(
  "/terminate/:id",
  requestValidator.requestParams(generalValidator.IdSchema),
  interviewController.terminateInterview,
);

interviewRouter.post(
  "/virtual/ai",
  requestValidator.requestBody(interviewValidator.VirtualInterviewAISchema),
  interviewController.virtualInterviewAI,
);

interviewRouter.post(
  "/update/decision/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  requestValidator.requestBody(
    interviewValidator.UpdateInterviewAcceptDecisionSchema,
  ),
  interviewController.updateInterviewAcceptDecision,
);

interviewRouter.post(
  "/update/timeline/:id",
  requestValidator.requestParams(generalValidator.IdSchema),
  requestValidator.requestBody(
    interviewValidator.UpdateInterviewTimelineSchema,
  ),
  interviewController.updateInterviewTimeline,
);
