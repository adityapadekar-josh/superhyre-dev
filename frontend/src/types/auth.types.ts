import { TokenUsage } from "@/types/chat-model.types";
import {
  AccountStatusEnum,
  ReferralCodeStatusEnum,
  UserRoleEnum,
} from "@/lib/enums";

export type User = {
  _id: string;
  name: string;
  email: string;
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
};

export type IReferralCode = {
  _id: string;
  code: string;
  status: ReferralCodeStatusEnum;
  createdAt: Date;
  updatedAt: Date;
};

export type AIServiceTokenUsage = {
  _id: string;
  questionGeneration: TokenUsage;
  interview: TokenUsage;
  report: TokenUsage;
};
