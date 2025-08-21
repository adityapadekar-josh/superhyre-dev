import mongoose from "mongoose";

import { ISimulationJob } from "../types/job.types";
import { JobModel } from "./job.model";

const SimulationJobSchema = new mongoose.Schema({
  company: {
    type: String,
    required: [true, "Please provide company name"],
  },
  companyShortCode: {
    type: String,
    required: [true, "Please provide company short code"],
  },
  companyDescription: {
    type: String,
    required: [true, "Please provide company description"],
  },
});

export const SimulationJobModel = JobModel.discriminator<ISimulationJob>(
  "SimulationJob",
  SimulationJobSchema,
);
