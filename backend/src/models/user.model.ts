import mongoose from "mongoose";

import { IUser } from "../types/user.types";
import { AccountStatusEnum, UserRoleEnum } from "../lib/enums";

const UserSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Please provide name"],
    },
    email: {
      type: String,
      required: [true, "Please provide email"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Please provide password"],
    },
    organization: {
      type: String,
      required: [true, "Please provide organization"],
    },
    position: {
      type: String,
      required: [true, "Please provide position"],
    },
    organizationWebsite: {
      type: String,
      required: [true, "Please provide organizationWebsite"],
    },
    role: {
      type: String,
      enum: Object.values(UserRoleEnum),
      default: UserRoleEnum.SIMULATION_USER,
    },
    credits: {
      type: Number,
      default: 5,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    accountStatus: {
      type: String,
      enum: Object.values(AccountStatusEnum),
      default: AccountStatusEnum.ACTIVE,
    },
    referralCode: {
      type: String,
      default: null,
    },
  },
  { timestamps: true },
);

export const UserModel = mongoose.model<IUser>("User", UserSchema);
