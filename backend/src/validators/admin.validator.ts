import Joi from "joi";

import { IActivityLog, IEventLog } from "../types/logger.types";
import { SearchSchema } from "./general.validator";

export const SearchUsersSchema = SearchSchema.concat(
  Joi.object({
    filter: Joi.string()
      .trim()
      .valid(...["name", "email", "organization"])
      .optional(),
  }),
);

export const SearchActivityLogSchema = SearchSchema.concat(
  Joi.object({
    filter: Joi.string()
      .trim()
      .valid(
        ...(["logStatement", "status", "timestamp", "user"] as Array<
          keyof IActivityLog
        >),
      )
      .optional(),
  }),
);

export const SearchEventLogSchema = SearchSchema.concat(
  Joi.object({
    filter: Joi.string()
      .trim()
      .valid(
        ...(["logStatement", "status", "location"] as Array<keyof IEventLog>),
      )
      .optional(),
  }),
);
