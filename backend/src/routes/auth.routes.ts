import { Router } from "express";

import * as authController from "../controllers/auth.controller";
import { requestValidator, protect, authorize } from "../middlewares";
import * as authValidator from "../validators/auth.validator";
import * as generalValidator from "../validators/general.validator";
import { UserRoleEnum } from "../lib/enums";

export const authRouter = Router();

authRouter.post(
  "/signup",
  requestValidator.requestBody(authValidator.SignUpSchema),
  authController.signup,
);

authRouter.post(
  "/login",
  requestValidator.requestBody(authValidator.LoginSchema),
  authController.login,
);

authRouter.post(
  "/verify-email",
  requestValidator.requestBody(generalValidator.TokenSchema),
  authController.verifyEmail,
);

authRouter.post("/logout", authController.logout);

// authRouter.post(
//   "/password/forgot",
//   requestValidator.requestBody(generalValidator.EmailSchema),
//   authController.forgotPassword,
// );

// authRouter.post(
//   "/password/reset",
//   requestValidator.requestBody(authValidator.ResetPasswordSchema),
//   authController.resetPassword,
// );

authRouter.get("/me", protect, authController.getLoggedInUser);

authRouter.post("/access-token/refresh", authController.refreshAccessToken);

authRouter.get(
  "/credits",
  protect,
  authorize(UserRoleEnum.USER, UserRoleEnum.SIMULATION_USER),
  authController.fetchCredits,
);
