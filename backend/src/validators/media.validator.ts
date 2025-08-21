import Joi from "joi";

export const TextSchema = Joi.object({
  text: Joi.string().trim().required(),
});
