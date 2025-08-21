import mongoose from "mongoose";

import { IVerificationToken } from "../types/user.types";
import { VerificationTokenEnum } from "../lib/enums";

const VerificationTokenSchema = new mongoose.Schema<IVerificationToken>(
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
    type: {
      type: String,
      enum: Object.values(VerificationTokenEnum),
      required: [true, "Please provide verification token type"],
    },
    expiresAt: {
      type: Date,
      required: [true, "Please provide an expiration date"],
    },
  },
  { timestamps: true },
);

VerificationTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const VerificationTokenModel = mongoose.model<IVerificationToken>(
  "VerificationToken",
  VerificationTokenSchema,
);
