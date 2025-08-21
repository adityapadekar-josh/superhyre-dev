import mongoose from "mongoose";

import { IOrganization } from "../types/organization.types";

const OrganizationSchema = new mongoose.Schema<IOrganization>(
  {
    name: {
      type: String,
      required: [true, "Please provide company name"],
    },
    shortCode: {
      type: String,
      required: [true, "Please provide company short code"],
    },
    description: {
      type: String,
      required: [true, "Please provide company description"],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Please provide creator"],
    },
  },
  { timestamps: true },
);

export const OrganizationModel = mongoose.model<IOrganization>(
  "Organization",
  OrganizationSchema,
);
