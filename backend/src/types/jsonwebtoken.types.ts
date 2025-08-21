import jwt from "jsonwebtoken";
import { ObjectId } from "mongoose";

import {
  AuthTokenEnum,
  UserRoleEnum,
  VerificationTokenEnum,
} from "../lib/enums";

export interface IAuthAccessJwtPayload extends jwt.JwtPayload {
  sessionId: ObjectId;
  userId: ObjectId;
  role: UserRoleEnum;
  type: AuthTokenEnum.ACCESS;
}

export interface IAuthRefreshJwtPayload extends jwt.JwtPayload {
  id: ObjectId;
  userId: ObjectId;
  token: string;
  type: AuthTokenEnum.REFRESH;
}

export interface IVerificationJwtPayload extends jwt.JwtPayload {
  userId: ObjectId;
  token: string;
  type: VerificationTokenEnum;
}
