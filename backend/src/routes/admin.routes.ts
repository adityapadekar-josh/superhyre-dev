import { Router } from "express";

import * as adminController from "../controllers/admin.controller";
import { requestValidator, protect, authorize } from "../middlewares";
import * as authValidator from "../validators/auth.validator";
import * as adminValidator from "../validators/admin.validator";
import * as generalValidator from "../validators/general.validator";
import { UserRoleEnum } from "../lib/enums";

export const adminRouter = Router();

adminRouter.post(
  "/register/user",
  protect,
  authorize(UserRoleEnum.ADMIN),
  requestValidator.requestBody(authValidator.SignUpSchema),
  adminController.registerUser,
);

adminRouter.get(
  "/user/all",
  protect,
  authorize(UserRoleEnum.ADMIN),
  requestValidator.requestQuery(adminValidator.SearchUsersSchema),
  adminController.fetchUsers,
);

adminRouter.get(
  "/log/activity",
  protect,
  authorize(UserRoleEnum.ADMIN),
  requestValidator.requestQuery(adminValidator.SearchActivityLogSchema),
  adminController.fetchActivityLogs,
);

adminRouter.get(
  "/log/event",
  protect,
  authorize(UserRoleEnum.ADMIN),
  requestValidator.requestQuery(adminValidator.SearchEventLogSchema),
  adminController.fetchEventLogs,
);

adminRouter.get(
  "/stats/user",
  protect,
  authorize(UserRoleEnum.ADMIN),
  adminController.fetchAdminDashboardUserStats,
);
