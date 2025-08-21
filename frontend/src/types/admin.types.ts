import { TokenUsage } from "@/types/chat-model.types";
import { LogEventLocationEnum, LogStatusEnum } from "@/lib/enums";
import { User } from "@/types/auth.types";

export type UsersListItem = {
  _id: string;
  name: string;
  email: string;
  organization: {
    _id: string;
    name: string;
    shortCode: string;
  } | null;
  tokenUsage: {
    _id: string;
    questionGeneration: TokenUsage;
    interview: TokenUsage;
    report: TokenUsage;
  } | null;
  createdAt: Date;
  updatedAt: Date;
};

export type BaseLog = {
  _id: string;
  logStatement: string;
  status: LogStatusEnum;
  timestamp: Date;
};

export type ActivityLog = BaseLog & {
  user: string | User;
};

export type EventLog = BaseLog & {
  location: LogEventLocationEnum;
};
