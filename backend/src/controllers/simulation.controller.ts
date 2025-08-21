import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import { FilterQuery } from "mongoose";

import { ISimulationJob } from "../types/job.types";
import { ISimulationReports } from "../types/report.types";
import { InterviewEnum, JobStatusEnum } from "../lib/enums";
import { CustomAPIError, processServerError } from "../errors";
import { SimulationJobModel } from "../models/simulation-job.model";
import { InterviewModel } from "../models/interview.model";
import { UserModel } from "../models/user.model";
import { ReportModel } from "../models/report.model";
import { Log } from "../services/logger.services";

export const fetchSimulationJobs: RequestHandler = async (req, res) => {
  const { status } = req.query;

  const filter: FilterQuery<ISimulationJob> = {
    status: status ? status : JobStatusEnum.OPEN,
    __t: "SimulationJob",
  };

  try {
    const simulationJobs = await SimulationJobModel.find(filter)
      .select("-questions")
      .sort({ createdAt: -1 });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Jobs fetched successfully",
      result: simulationJobs,
    });
  } catch (error) {
    processServerError(error, "Failed to fetch jobs");
  }
};

export const createSimulationInterview: RequestHandler = async (req, res) => {
  const { jobId, type } = req.body;
  const user = req.user!;

  try {
    if (user.credits <= 0) {
      throw new CustomAPIError("No credits available", StatusCodes.FORBIDDEN);
    }

    const simulationJob = await SimulationJobModel.findById(jobId);

    if (
      !simulationJob ||
      simulationJob.status === JobStatusEnum.ARCHIVED ||
      simulationJob.status === JobStatusEnum.CLOSED
    ) {
      throw new CustomAPIError("Job not available", StatusCodes.NOT_FOUND);
    }

    const interview = await InterviewModel.create({
      candidateName: user.name,
      candidateEmail: user.email,
      job: jobId,
      type,
    });

    await UserModel.findByIdAndUpdate(user._id, { $inc: { credits: -1 } });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview created successfully",
      result: interview._id,
    });

    Log.Event.interview.success(
      `Interview (Simulation) created successfully - Name: ${user.name}, Email: ${user.email}`,
    );
  } catch (error) {
    Log.Event.interview.error(
      `Interview (Simulation) creation failed - Name: ${user.name}, Email: ${user.email}`,
    );
    processServerError(error, "Failed to create interview. Please try again");
  }
};

export const fetchSimulationReports: RequestHandler = async (req, res) => {
  const user = req.user!;

  try {
    const simulationReports = await ReportModel.aggregate<ISimulationReports>([
      {
        $lookup: {
          from: "interviews",
          localField: "interview",
          foreignField: "_id",
          as: "interviewData",
        },
      },
      {
        $unwind: "$interviewData",
      },
      {
        $match: {
          "interviewData.type": InterviewEnum.SIMULATION_VIRTUAL,
          "interviewData.candidateEmail": user.email,
        },
      },
      {
        $lookup: {
          from: "jobs",
          localField: "interviewData.job",
          foreignField: "_id",
          as: "jobData",
        },
      },
      {
        $unwind: "$jobData",
      },
      {
        $project: {
          _id: 1,
          type: 1,
          overallScore: 1,
          createdAt: 1,
          updatedAt: 1,
          interview: "$interviewData._id",
          job: {
            _id: "$jobData._id",
            role: "$jobData.role",
            company: "$jobData.company",
            companyShortCode: "$jobData.companyShortCode",
          },
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Reports fetched",
      result: simulationReports,
    });
  } catch (error) {
    processServerError(error, "Failed to fetch reports");
  }
};
