import { ObjectId } from "mongoose";
import { TTokenUsage } from "./chat-model.types";

export interface IUsersList {
  _id: ObjectId;
  name: string;
  email: string;
  organization: {
    _id: ObjectId;
    name: string;
    shortCode: string;
  } | null;
  tokenUsage: {
    _id: ObjectId;
    questionGeneration: TTokenUsage;
    interview: TTokenUsage;
    report: TTokenUsage;
  } | null;
  createdAt: Date;
  updatedAt: Date;
}
