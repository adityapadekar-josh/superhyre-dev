import { Request, Response, NextFunction } from "express";
import Joi from "joi";

import { validate } from "../utils/validator.util";

export const requestBody = (schema: Joi.Schema) => {
  return async (req: Request, _: Response, next: NextFunction) => {
    await validate(schema, req.body);
    next();
  };
};

export const requestParams = (schema: Joi.Schema) => {
  return async (req: Request, _: Response, next: NextFunction) => {
    await validate(schema, req.params);
    next();
  };
};

export const requestQuery = (schema: Joi.Schema) => {
  return async (req: Request, _: Response, next: NextFunction) => {
    await validate(schema, req.query);
    next();
  };
};
