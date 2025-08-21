import { Document, ObjectId } from "mongoose";

import { IUser } from "./user.types";
import { LogEventLocationEnum, LogStatusEnum } from "../lib/enums";

export interface IBaseLog extends Document {
  logStatement: string;
  status: LogStatusEnum;
  timestamp: Date;
}

export interface IActivityLog extends IBaseLog {
  user: ObjectId | IUser;
}

export interface IEventLog extends IBaseLog {
  location: LogEventLocationEnum;
}
