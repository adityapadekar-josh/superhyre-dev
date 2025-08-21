import mongoose from "mongoose";
import { StatusCodes } from "http-status-codes";

import { CustomAPIError } from "../errors";

export const connectDB = async (url: string) => {
  try {
    await mongoose.connect(url);
    console.log("Database connected successfully");
  } catch (error) {
    throw new CustomAPIError(
      "Failed to connect to the database",
      StatusCodes.INTERNAL_SERVER_ERROR,
    );
  }
};
