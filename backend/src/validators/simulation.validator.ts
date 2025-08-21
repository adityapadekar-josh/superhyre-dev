import Joi from "joi";

import { InterviewEnum } from "../lib/enums";

export const CreateSimulationInterviewSchema = Joi.object({
  jobId: Joi.string().trim().required(),
  type: Joi.string().trim().valid(InterviewEnum.SIMULATION_VIRTUAL).required(),
});
