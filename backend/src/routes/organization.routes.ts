import { Router } from "express";

import * as organizationController from "../controllers/organization.controller";
import { requestValidator, protect, authorize } from "../middlewares";
import * as generalValidator from "../validators/general.validator";
import * as organizationValidator from "../validators/organization.validator";
import { UserRoleEnum } from "../lib/enums";

export const organizationRouter = Router();

organizationRouter.get(
  "/",
  protect,
  authorize(UserRoleEnum.USER),
  organizationController.fetchOrganization,
);

organizationRouter.post(
  "/",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestBody(organizationValidator.OrganizationSchema),
  organizationController.createOrganization,
);

organizationRouter.put(
  "/",
  protect,
  authorize(UserRoleEnum.USER),
  requestValidator.requestBody(organizationValidator.OrganizationSchema),
  organizationController.updateOrganization,
);
