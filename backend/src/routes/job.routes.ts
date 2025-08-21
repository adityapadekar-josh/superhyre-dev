import { Router } from "express";

import * as jobController from "../controllers/job.controller";
import { requestValidator, protect, authorize } from "../middlewares";
import * as generalValidator from "../validators/general.validator";
import * as jobValidator from "../validators/job.validator";
import { UserRoleEnum } from "../lib/enums";

export const jobRouter = Router();

jobRouter.get(
  "/all",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestQuery(jobValidator.SearchJobSchema),
  jobController.fetchJobs,
);

jobRouter.get(
  "/statistics",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestQuery(jobValidator.SearchJobSchema),
  jobController.fetchJobStatistics,
);

jobRouter.get(
  "/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  requestValidator.requestQuery(jobValidator.SearchJobSchema),
  jobController.fetchJob,
);

jobRouter.post(
  "/interview/invites/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  requestValidator.requestBody(jobValidator.SendJobInterviewInvites),
  jobController.sendInterviewInvites,
);

jobRouter.get(
  "/interview/:id",
  requestValidator.requestParams(generalValidator.IdSchema),
  jobController.fetchJobForInterview,
);

jobRouter.post(
  "/generate-question/ai",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestBody(jobValidator.QuestionGenerationSchema),
  jobController.generateQuestionsWithAi,
);

jobRouter.post(
  "/",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestBody(jobValidator.JobSchema),
  jobController.createJob,
);

jobRouter.put(
  "/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  requestValidator.requestBody(jobValidator.JobSchema),
  jobController.editJob,
);

jobRouter.get(
  "/published/:organization/:role/:id",
  jobController.fetchPublishedJob,
);

jobRouter.post(
  "/publish/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  jobController.publishJob,
);

jobRouter.post(
  "/unpublish/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestParams(generalValidator.IdSchema),
  jobController.unpublishJob,
);

jobRouter.post(
  "/application/process/:id",
  requestValidator.requestParams(generalValidator.IdSchema),
  requestValidator.requestBody(jobValidator.JobApplicationSchema),
  jobController.processJobApplication,
);

jobRouter.get(
  "/application/:id",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestQuery(jobValidator.SearchJobApplicationSchema),
  jobController.fetchJobApplications,
);
