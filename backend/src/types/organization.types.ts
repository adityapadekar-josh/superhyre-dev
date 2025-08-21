import { Document, ObjectId } from "mongoose";

import { IUser } from "./user.types";

export interface IOrganization extends Document {
  name: string;
  shortCode: string;
  description: string;
  createdBy: ObjectId | IUser;
  createdAt: Date;
  updatedAt: Date;
}
