import { StatusCodes } from "http-status-codes";
import { CustomAPIError } from "./CustomAPIError";

export { CustomAPIError };

export const processServerError = (error: unknown, customMessage: string) => {
  if (error instanceof CustomAPIError) {
    throw error;
  }

  throw new CustomAPIError(customMessage, StatusCodes.INTERNAL_SERVER_ERROR);
};
