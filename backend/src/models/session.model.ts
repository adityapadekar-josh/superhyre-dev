import mongoose from "mongoose";

import { ISession } from "../types/user.types";

const SessionSchema = new mongoose.Schema<ISession>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Please provide user Id"],
    },
    token: {
      type: String,
      required: [true, "Please provide token"],
    },
    expiresAt: {
      type: Date,
      required: [true, "Please provide an expiration date"],
    },
  },
  { timestamps: true },
);

SessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const SessionModel = mongoose.model<ISession>("Session", SessionSchema);
