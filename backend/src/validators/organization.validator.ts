import Joi from "joi";

export const OrganizationSchema = Joi.object({
  name: Joi.string().trim().required(),
  shortCode: Joi.string().trim().required(),
  description: Joi.string().trim().required(),
});
