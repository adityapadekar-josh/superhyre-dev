import mongoose from "mongoose";

import { IEventLog } from "../types/logger.types";
import { LogEventLocationEnum, LogStatusEnum } from "../lib/enums";

const EventLogSchema = new mongoose.Schema<IEventLog>({
  location: {
    type: String,
    enum: Object.values(LogEventLocationEnum),
    required: [true, "Please provide event location"],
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
    default: Date.now,
  },
});

export const EventLogModel = mongoose.model<IEventLog>(
  "EventLog",
  EventLogSchema,
);
