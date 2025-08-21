import mongoose from "mongoose";

import { IReferralCode } from "../types/user.types";
import { ReferralCodeStatusEnum } from "../lib/enums";

const ReferralCodeSchema = new mongoose.Schema<IReferralCode>(
  {
    code: {
      type: String,
      required: [true, "Please provide code"],
      unique: true,
    },
    status: {
      type: String,
      enum: Object.values(ReferralCodeStatusEnum),
      default: ReferralCodeStatusEnum.ACTIVE,
    },
  },
  { timestamps: true },
);

export const ReferralCodeModel = mongoose.model<IReferralCode>(
  "ReferralCode",
  ReferralCodeSchema,
);
