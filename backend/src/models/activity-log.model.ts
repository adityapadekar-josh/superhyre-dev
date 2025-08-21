import mongoose from "mongoose";

import { IActivityLog } from "../types/logger.types";
import { LogStatusEnum } from "../lib/enums";

const ActivityLogSchema = new mongoose.Schema<IActivityLog>({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "Please provide user Id"],
  },
  logStatement: {
    type: String,
    required: [true, "Please provide log statement"],
  },
  status: {
    type: String,
    enum: Object.values(LogStatusEnum),
    required: [true, "Please provide the log status"],
  },
  timestamp: {
    type: Date,
    default: new Date(),
  },
});

export const ActivityLogModel = mongoose.model<IActivityLog>(
  "ActivityLog",
  ActivityLogSchema,
);
