import Joi from "joi";
import { StatusCodes } from "http-status-codes";

import { CustomAPIError } from "../errors";

const options = { abortEarly: false };

export const validate = async (
  schema: Joi.Schema,
  obj: Record<string, unknown>,
) => {
  try {
    await schema.validateAsync(obj, options);
  } catch (error) {
    throw new CustomAPIError("Invalid input", StatusCodes.UNPROCESSABLE_ENTITY);
  }
};
