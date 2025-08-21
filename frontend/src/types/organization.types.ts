import { User } from "@/types/auth.types";

export type Organization = {
  _id: string;
  name: string;
  shortCode: string;
  description: string;
  createdBy: string | User;
  createdAt: Date;
  updatedAt: Date;
};
