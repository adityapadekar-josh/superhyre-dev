import Joi from "joi";

export const GenerateVirtualInterviewReportSchema = Joi.object({
  promptContent: Joi.array()
    .items(Joi.array().items(Joi.string().trim()).length(2))
    .required(),
  questions: Joi.array().items(Joi.string().trim()).required(),
  interviewId: Joi.string().trim().required(),
});
