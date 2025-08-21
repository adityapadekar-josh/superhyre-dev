import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import { ObjectId } from "mongoose";

import { envConfig } from "../config/env.config";
import {
  IAuthAccessJwtPayload,
  IAuthRefreshJwtPayload,
  IVerificationJwtPayload,
} from "../types/jsonwebtoken.types";
import { IUser } from "../types/user.types";
import {
  AccountStatusEnum,
  AuthTokenEnum,
  ReferralCodeStatusEnum,
  UserRoleEnum,
  VerificationTokenEnum,
} from "../lib/enums";
import { CustomAPIError, processServerError } from "../errors";
import { UserModel } from "../models/user.model";
import { SessionModel } from "../models/session.model";
import { VerificationTokenModel } from "../models/verification-token.model";
import { ReferralCodeModel } from "../models/referral-code.model";
import { OrganizationModel } from "../models/organization.model";
import { jwtExpireTimeInSeconds, signJwt, verifyJwt } from "../utils/jwt.util";
import {
  checkPassword,
  generateRandomHash,
  hashPassword,
} from "../utils/auth.utils";
import { sendEmail, createEmailTemplate } from "../utils/email.util";

const cookieOptions = {
  httpOnly: true,
  sameSite: "none" as const,
  secure: true,
  path: "/",
  domain: ".hyperhire.ai",
};

export const signup: RequestHandler = async (req, res) => {
  const {
    name,
    email,
    password,
    organization,
    position,
    organizationWebsite,
    referralCode,
  } = req.body;

  try {
    if (referralCode) {
      const referralCodeExists = await ReferralCodeModel.findOne({
        code: referralCode,
      });

      if (!referralCodeExists) {
        throw new CustomAPIError(
          "Invalid referral code",
          StatusCodes.BAD_REQUEST,
        );
      }

      if (referralCodeExists.status === ReferralCodeStatusEnum.DISABLED) {
        throw new CustomAPIError(
          "Invalid referral code",
          StatusCodes.BAD_REQUEST,
        );
      }
    }

    const userExists = await UserModel.findOne({ email });

    if (userExists && userExists.verified) {
      throw new CustomAPIError("Email already in use", StatusCodes.CONFLICT);
    }

    let user = userExists;
    if (!user) {
      const hashedPassword = await hashPassword(password);

      user = await UserModel.create({
        name,
        email,
        password: hashedPassword,
        organization,
        position,
        organizationWebsite,
        referralCode: referralCode ?? null,
      });
    }

    const token = generateRandomHash(64);

    const verificationToken = signJwt<IVerificationJwtPayload>(
      {
        userId: user.id,
        token,
        type: VerificationTokenEnum.EMAIL_VERIFICATION,
      },
      VerificationTokenEnum.EMAIL_VERIFICATION,
    );

    await VerificationTokenModel.create({
      user: user.id,
      token: token,
      type: VerificationTokenEnum.EMAIL_VERIFICATION,
      expiresAt: new Date(
        Date.now() + jwtExpireTimeInSeconds.EMAIL_VERIFICATION * 1000,
      ),
    });

    const emailSubject = "Email verification";
    const emailBody = createEmailTemplate("email-verification", {
      name: user.name,
      link: `${envConfig.clientUrl}/auth/verify-email?token=${verificationToken}`,
    });

    await sendEmail(email, emailSubject, emailBody);

    res
      .status(StatusCodes.CREATED)
      .json({ success: true, message: "User signed up successfully" });
  } catch (error) {
    processServerError(error, "Failed to sign up the user. Please try again");
  }
};

export const login: RequestHandler = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await UserModel.findOne({ email });

    if (!user) {
      throw new CustomAPIError("Invalid credentials", StatusCodes.UNAUTHORIZED);
    }

    if (!user.verified) {
      throw new CustomAPIError(
        "Email not verified! Please verify your email",
        StatusCodes.UNAUTHORIZED,
      );
    }

    const isPasswordCorrect = await checkPassword(password, user.password);
    if (!isPasswordCorrect) {
      throw new CustomAPIError("Invalid credentials", StatusCodes.UNAUTHORIZED);
    }

    if (user.accountStatus !== AccountStatusEnum.ACTIVE) {
      throw new CustomAPIError(
        "Account is disabled. Please contact support",
        StatusCodes.UNAUTHORIZED,
      );
    }

    const token = generateRandomHash(64);

    const newSession = await SessionModel.create({
      user: user.id,
      token,
      expiresAt: new Date(Date.now() + jwtExpireTimeInSeconds.REFRESH * 1000),
    });

    if (!newSession) {
      throw new CustomAPIError(
        "Failed to create session",
        StatusCodes.UNAUTHORIZED,
      );
    }

    const refreshToken = signJwt<IAuthRefreshJwtPayload>(
      {
        id: newSession._id as ObjectId,
        userId: user._id as ObjectId,
        token,
        type: AuthTokenEnum.REFRESH,
      },
      AuthTokenEnum.REFRESH,
    );

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      expires: new Date(Date.now() + jwtExpireTimeInSeconds.REFRESH * 1000),
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Login successful",
    });
  } catch (error) {
    processServerError(error, "Failed to login. Please try again");
  }
};

export const logout: RequestHandler = async (req, res) => {
  const { refreshToken } = req.cookies;

  try {
    const decodedRefreshToken = verifyJwt<IAuthRefreshJwtPayload>(refreshToken);

    if (
      decodedRefreshToken &&
      decodedRefreshToken.type !== AuthTokenEnum.REFRESH
    ) {
      await SessionModel.findByIdAndDelete(decodedRefreshToken.id);
    }
  } catch (error) {
    //! Maybe implement a logger and log the error out
  } finally {
    res.clearCookie("refreshToken", cookieOptions);
    res
      .status(StatusCodes.OK)
      .json({ success: true, message: "Logout successful" });
  }
};

export const verifyEmail: RequestHandler = async (req, res) => {
  const { token } = req.body;

  try {
    const decodedToken = verifyJwt<IVerificationJwtPayload>(token);

    if (
      !decodedToken ||
      decodedToken.type !== VerificationTokenEnum.EMAIL_VERIFICATION
    ) {
      throw new CustomAPIError("Invalid token", StatusCodes.BAD_REQUEST);
    }

    const [verificationToken, user] = await Promise.all([
      VerificationTokenModel.findOne({ token: decodedToken.token }),
      UserModel.findById(decodedToken.userId),
    ]);

    if (!user) {
      throw new CustomAPIError("Invalid token", StatusCodes.BAD_REQUEST);
    }

    if (user.verified) {
      throw new CustomAPIError(
        "Email is already verified",
        StatusCodes.CONFLICT,
      );
    }

    if (!verificationToken) {
      throw new CustomAPIError("Invalid token", StatusCodes.BAD_REQUEST);
    }

    if (
      verificationToken.user.toString() !== (user._id as ObjectId).toString() ||
      verificationToken.type !== VerificationTokenEnum.EMAIL_VERIFICATION
    ) {
      throw new CustomAPIError("Token mismatch", StatusCodes.BAD_REQUEST);
    }

    if (user.verified) {
      return res
        .status(StatusCodes.OK)
        .json({ success: true, message: "Email already verified" });
    }

    await Promise.all([
      UserModel.findByIdAndUpdate(user._id, { verified: true }),
      VerificationTokenModel.deleteOne({ _id: verificationToken._id }),
    ]);

    res
      .status(StatusCodes.OK)
      .json({ success: true, message: "Email verified successfully" });
  } catch (error) {
    processServerError(error, "Failed to verify email! Please try again");
  }
};

// export const forgotPassword: RequestHandler = async (req, res) => {
//   const { email } = req.body;
//   try {
//     const userRow = await pool.query("SELECT * FROM credentials_accounts WHERE email = $1", [email]);

//     if (userRow.rowCount && userRow.rows[0].verified) {
//       // If user exists in database and email is verified then send reset password email
//       const token = generateRandomHash(64);
//       const jwtPayload = {
//         userId: userRow.rows[0].user_id,
//         token,
//         type: JwtToken.PASSWORD_RESET,
//       };

//       await pool.query(
//         "INSERT INTO verification_tokens (user_id, token, type, expireAt) \
//         VALUES ($1, $2, $3, $4) \
//         ON CONFLICT (user_id, type) DO UPDATE \
//         SET (token, expireAt, createdAt) = (EXCLUDED.token, EXCLUDED.expireAt, CURRENT_TIMESTAMP)",
//         [
//           userRow.rows[0].user_id,
//           token,
//           JwtToken.PASSWORD_RESET,
//           new Date(Date.now() + jwtExpireTimeInSeconds.PASSWORD_RESET * 1000),
//         ],
//       );

//       const resetPasswordToken = signJwt(jwtPayload, JwtToken.VERIFICATION);

//       const emailSubject = "Reset your password";
//       const emailBody = `Please click on the link below to reset your password: \
//       ${envConfig.clientUrl}/auth/reset-password?token=${resetPasswordToken}`;

//       await sendEmail(email, emailSubject, emailBody);
//     }

//     res.status(StatusCodes.OK).json({
//       success: true,
//       message: "If the user exists in our database, we have sent you an email",
//     });
//   } catch (error) {
//     if (error instanceof CustomAPIError) {
//       throw error;
//     }

//     throw new CustomAPIError("Failed to send password reset link", StatusCodes.INTERNAL_SERVER_ERROR);
//   }
// };

// export const resetPassword: RequestHandler = async (req, res) => {
//   const { token, password } = req.body;

//   try {
//     const decodedToken = verifyJwt<IVerificationJwtPayload>(token as string);

//     if (!decodedToken || decodedToken.type !== JwtToken.PASSWORD_RESET) {
//       throw new CustomAPIError("Verification token not valid", StatusCodes.UNAUTHORIZED);
//     }

//     const userRow = await pool.query("SELECT * FROM credentials_accounts WHERE user_id = $1", [decodedToken.userId]);

//     if (!userRow.rowCount) {
//       throw new CustomAPIError("Verification token not valid", StatusCodes.UNAUTHORIZED);
//     }

//     const hashedPassword = await hashPassword(password);

//     await pool.query("UPDATE credentials_accounts SET password = $1 WHERE user_id = $2", [
//       hashedPassword,
//       decodedToken.userId,
//     ]);

//     res.status(StatusCodes.OK).json({ success: true, message: "Password reset successful" });
//   } catch (error) {
//     if (error instanceof CustomAPIError) {
//       throw error;
//     }

//     throw new CustomAPIError("Failed to reset password", StatusCodes.INTERNAL_SERVER_ERROR);
//   }
// };

export const getLoggedInUser: RequestHandler = async (req, res) => {
  const user = req.user!;

  try {
    let miscellaneousData = {};
    if (user.role === UserRoleEnum.USER) {
      const organization = await OrganizationModel.findOne({
        createdBy: user._id,
      });

      if (organization) {
        miscellaneousData = { ...miscellaneousData, organization };
      }
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "User fetched successfully",
      result: { user, miscellaneousData },
    });
  } catch (error) {
    processServerError(error, "Failed to fetch the logged in user");
  }
};

export const refreshAccessToken: RequestHandler = async (req, res) => {
  const { refreshToken } = req.cookies;

  try {
    const decodedRefreshToken = verifyJwt<IAuthRefreshJwtPayload>(refreshToken);

    if (
      !decodedRefreshToken ||
      decodedRefreshToken.type !== AuthTokenEnum.REFRESH
    ) {
      throw new CustomAPIError(
        "Refresh token not valid",
        StatusCodes.UNAUTHORIZED,
      );
    }

    const session = await SessionModel.findById(
      decodedRefreshToken.id,
    ).populate("user", "_id role");

    if (
      !session ||
      !(session.user as IUser)?._id ||
      session.token !== decodedRefreshToken.token
    ) {
      throw new CustomAPIError(
        "Refresh token not valid",
        StatusCodes.UNAUTHORIZED,
      );
    }

    const newAccessToken = signJwt<IAuthAccessJwtPayload>(
      {
        sessionId: session._id as ObjectId,
        userId: session.user as ObjectId,
        role: (session.user as IUser).role,
        type: AuthTokenEnum.ACCESS,
      },
      AuthTokenEnum.ACCESS,
    );

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Access token refreshed",
      result: newAccessToken,
    });
  } catch (error) {
    res.clearCookie("refreshToken", cookieOptions);
    processServerError(error, "Failed to refresh access token");
  }
};

export const fetchCredits: RequestHandler = async (req, res) => {
  const user = req.user!;
  try {
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Credits fetched",
      result: user.credits,
    });
  } catch (error) {
    processServerError(error, "Failed to fetch credits. Please try again");
  }
};
