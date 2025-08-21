import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";

import { processServerError } from "../errors";
import { JobApplicationJobModel } from "../models/job-application.model";
import { InterviewModel } from "../models/interview.model";
import { InterviewStatusEnum } from "../lib/enums";
import {
  getStartDate,
  initializeChartData,
  sortChartData,
} from "../utils/chart.utils";

export const fetchDashboardJobApplicationStats: RequestHandler = async (
  req,
  res,
) => {
  const user = req.user!;

  try {
    const endDate = new Date();
    const startDate = getStartDate(endDate.getMonth(), endDate.getFullYear());

    const applicationData = await JobApplicationJobModel.aggregate([
      {
        $lookup: {
          from: "jobs",
          localField: "job",
          foreignField: "_id",
          as: "jobData",
        },
      },
      { $unwind: "$jobData" },
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
          "jobData.createdBy": user._id,
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
    ]);

    const chartData = initializeChartData(startDate);

    applicationData.forEach((item) => {
      const key = `${item._id.year}-${item._id.month}`;
      if (chartData[key]) {
        chartData[key].count = item.count;
      }
    });

    const sortedChartData = sortChartData(chartData);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Job applications stats fetched successfully",
      result: sortedChartData,
    });
  } catch (error) {
    processServerError(
      error,
      "Failed to fetch job application stats. Please try again",
    );
  }
};

export const fetchDashboardInterviewStats: RequestHandler = async (
  req,
  res,
) => {
  const user = req.user!;

  try {
    const endDate = new Date();
    const startDate = getStartDate(endDate.getMonth(), endDate.getFullYear());

    const interviewData = await InterviewModel.aggregate([
      {
        $lookup: {
          from: "jobs",
          localField: "job",
          foreignField: "_id",
          as: "jobData",
        },
      },
      { $unwind: "$jobData" },
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
          "jobData.createdBy": user._id,
          status: InterviewStatusEnum.COMPLETED,
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
    ]);

    const chartData = initializeChartData(startDate);

    interviewData.forEach((item) => {
      const key = `${item._id.year}-${item._id.month}`;
      if (chartData[key]) {
        chartData[key].count = item.count;
      }
    });

    const sortedChartData = sortChartData(chartData);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Interview stats fetched successfully",
      result: sortedChartData,
    });
  } catch (error) {
    processServerError(
      error,
      "Failed to fetch interview stats. Please try again",
    );
  }
};
