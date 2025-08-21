import { ErrorRequestHandler } from "express";
import { StatusCodes } from "http-status-codes";

import { CustomAPIError } from "../errors";

//eslint-disable-next-line
export const errorHandler: ErrorRequestHandler = async (
  err: Error | CustomAPIError,
  req,
  res,
  next,
) => {
  const customError = {
    statusCode:
      err instanceof CustomAPIError
        ? err.statusCode
        : StatusCodes.INTERNAL_SERVER_ERROR,
    message: err.message || "Something went wrong! Please try again",
  };
  res
    .status(customError.statusCode)
    .json({ success: false, message: customError.message });
};
