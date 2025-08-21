import Joi from "joi";

export const SignUpSchema = Joi.object({
  name: Joi.string().trim().required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string()
    .trim()
    .min(8)
    .pattern(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    )
    .required(),
  organization: Joi.string().trim().required(),
  position: Joi.string().trim().required(),
  organizationWebsite: Joi.string()
    .trim()
    .uri({ scheme: [/https?/] })
    .required(),
  referralCode: Joi.string().trim().alphanum().length(6).optional(),
});

export const LoginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().trim().required(),
});

// export const VerificationTokenSchema = Joi.object({
//   userId: Joi.string().trim().required(),
//   token: Joi.string().trim().required(),
//   type: Joi.string().trim().valid(JwtToken.VERIFICATION).required(),
// }).unknown(true);

export const ResetPasswordSchema = Joi.object({
  password: Joi.string().trim().required(),
  token: Joi.string().trim().required(),
});
