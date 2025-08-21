import { Document, ObjectId } from "mongoose";

import { TTokenUsage } from "./chat-model.types";
import {
  AccountStatusEnum,
  ReferralCodeStatusEnum,
  UserRoleEnum,
  VerificationTokenEnum,
} from "../lib/enums";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  organization: string;
  position: string;
  organizationWebsite: string;
  role: UserRoleEnum;
  credits: number;
  verified: boolean;
  accountStatus: AccountStatusEnum;
  referralCode: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReferralCode extends Document {
  code: string;
  status: ReferralCodeStatusEnum;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISession extends Document {
  user: ObjectId | IUser;
  token: string;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IVerificationToken extends Document {
  user: ObjectId | IUser;
  token: string;
  type: VerificationTokenEnum;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAIServiceTokenUsage extends Document {
  user: ObjectId | IUser;
  questionGeneration: TTokenUsage;
  interview: TTokenUsage;
  report: TTokenUsage;
  createdAt: Date;
  updatedAt: Date;
}
