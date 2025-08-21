import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

import { IAuthAccessJwtPayload } from "../types/jsonwebtoken.types";
import { IUser } from "../types/user.types";
import { AuthTokenEnum } from "../lib/enums";
import { CustomAPIError } from "../errors";
import { UserModel } from "../models/user.model";
import { verifyJwt } from "../utils/jwt.util";

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new CustomAPIError("Unauthorized", StatusCodes.UNAUTHORIZED);
  }

  const accessToken = authHeader.split(" ")[1];

  const decodedAccessToken = verifyJwt<IAuthAccessJwtPayload>(accessToken);

  if (!decodedAccessToken || decodedAccessToken.type !== AuthTokenEnum.ACCESS) {
    throw new CustomAPIError("Unauthorized", StatusCodes.UNAUTHORIZED);
  }

  try {
    const user = await UserModel.findById(decodedAccessToken.userId).select(
      "-password",
    );

    if (!user) {
      throw new CustomAPIError("Unauthorized", StatusCodes.UNAUTHORIZED);
    }

    req.user = user;
    next();
  } catch (error) {
    throw new CustomAPIError("Unauthorized", StatusCodes.UNAUTHORIZED);
  }
};

export const authorize = (...roles: string[]) => {
  return (req: Request, _: Response, next: NextFunction) => {
    if (!roles.includes((req.user as IUser)?.role as string)) {
      throw new CustomAPIError(
        "User is not authorized to access this route",
        StatusCodes.FORBIDDEN,
      );
    }

    next();
  };
};
