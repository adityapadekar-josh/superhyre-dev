import Joi from "joi";

export const IdSchema = Joi.object({
  id: Joi.string().trim().required(),
});

export const TokenSchema = Joi.object({
  token: Joi.string().trim().required(),
});

export const EmailSchema = Joi.object({
  email: Joi.string()
    .trim()
    .email({ tlds: { allow: false } })
    .required(),
});

export const SearchSchema = Joi.object({
  page: Joi.string().trim().regex(/^\d+$/).optional(),
  search: Joi.string().trim().optional(),
});
