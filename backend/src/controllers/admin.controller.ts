import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import { FilterQuery, PipelineStage, Types } from "mongoose";

import { IActivityLog, IEventLog } from "./../types/logger.types";
import { UserRoleEnum } from "../lib/enums";
import { CustomAPIError, processServerError } from "../errors";
import { UserModel } from "../models/user.model";
import { ActivityLogModel } from "../models/activity-log.model";
import { hashPassword } from "../utils/auth.utils";
import { IUsersList } from "../types/admin.types";
import { IUser } from "../types/user.types";
import { EventLogModel } from "../models/event-log.model";
import { getStartDate, initializeChartData, sortChartData } from "../utils/chart.utils";
import { timeStamp } from "console";

export const registerUser: RequestHandler = async (req, res) => {
  const {
    name,
    email,
    password,
    organization,
    position,
    organizationWebsite,
    referralCode,
  } = req.body;
  try {
    const userExists = await UserModel.findOne({ email });

    if (userExists) {
      throw new CustomAPIError("Email already in use", StatusCodes.CONFLICT);
    }

    const hashedPassword = await hashPassword(password);

    await UserModel.create({
      name,
      email,
      password: hashedPassword,
      organization,
      position,
      organizationWebsite,
      role: UserRoleEnum.USER,
      verified: true,
      referralCode,
    });

    res
      .status(StatusCodes.CREATED)
      .json({ success: true, message: "User registered successfully" });
  } catch (error) {
    processServerError(error, "Failed to register user. Please try again");
  }
};

export const fetchUsers: RequestHandler = async (req, res) => {
  const { page = "1", search = "", filter = "" } = req.query;

  const ITEMS_PER_PAGE = 10;
  const currentPage = Math.max(1, parseInt(page as string));
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  let searchCondition: FilterQuery<IUsersList> = {};
  let additionalStages: PipelineStage[] = [];

  const allowedFilters = ["name", "email", "organization"];

  if (search) {
    if (!filter || filter === "name") {
      searchCondition = { name: { $regex: search, $options: "i" } };
    } else if (filter === "organization") {
      additionalStages = [
        {
          $lookup: {
            from: "organizations",
            let: { userId: "$_id" },
            pipeline: [
              {
                $match: {
                  $expr: { $eq: ["$createdBy", "$$userId"] },
                  name: { $regex: search, $options: "i" },
                },
              },
            ],
            as: "matchedOrganization",
          },
        },
        {
          $match: { $expr: { $gt: [{ $size: "$matchedOrganization" }, 0] } },
        },
      ];
    } else if (allowedFilters.includes(filter as string)) {
      searchCondition = {
        [filter as string]: { $regex: search, $options: "i" },
      };
    }
  }

  try {
    const [users, totalUsers] = await Promise.all([
      UserModel.aggregate<IUsersList>([
        ...additionalStages,
        {
          $match: {
            ...searchCondition,
            role: UserRoleEnum.USER,
          },
        },
        { $sort: { createdAt: -1 } },
        { $skip: offset },
        { $limit: ITEMS_PER_PAGE },
        {
          $lookup: {
            from: "organizations",
            localField: "_id",
            foreignField: "createdBy",
            as: "organizationData",
          },
        },
        {
          $lookup: {
            from: "aiservicetokenusages",
            localField: "_id",
            foreignField: "user",
            as: "tokenUsageData",
          },
        },
        {
          $unwind: {
            path: "$organizationData",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $unwind: {
            path: "$tokenUsageData",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $project: {
            _id: 1,
            name: 1,
            email: 1,
            organization: {
              $cond: {
                if: { $ifNull: ["$organizationData", false] },
                then: {
                  _id: "$organizationData._id",
                  name: "$organizationData.name",
                  shortCode: "$organizationData.shortCode",
                },
                else: null,
              },
            },
            tokenUsage: {
              $cond: {
                if: { $ifNull: ["$tokenUsageData", false] },
                then: {
                  _id: "$tokenUsageData._id",
                  questionGeneration: "$tokenUsageData.questionGeneration",
                  interview: "$tokenUsageData.interview",
                  report: "$tokenUsageData.report",
                },
                else: null,
              },
            },
            createdAt: 1,
            updatedAt: 1,
            filter: { $toLower: "$name" },
          },
        },
      ]),
      UserModel.aggregate([
        ...additionalStages,
        { $match: searchCondition },

        { $count: "total" },
      ]),
    ]);

    const total = totalUsers[0]?.total || 0;

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Users fetched",
      result: {
        data: users,
        currentPage,
        totalPages: Math.ceil(total / ITEMS_PER_PAGE),
        totalItems: total,
      },
    });
  } catch (error) {
    processServerError(error, "Failed to fetch users. Please try again");
  }
};

export const fetchActivityLogs: RequestHandler = async (req, res) => {
  const { page = "1", search = "", filter = "" } = req.query;

  const ITEMS_PER_PAGE = 10;
  const currentPage = Math.max(1, parseInt(page as string));
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  let searchCondition: FilterQuery<IActivityLog> = {};
  let additionalStages: PipelineStage[] = [];

  const activityLogKeys: Array<keyof IActivityLog> = [
    "logStatement",
    "status",
    "user",
  ];

  if (search) {
    if (!filter || filter === "user") {
      additionalStages = [
        {
          $lookup: {
            from: "users",
            let: { userId: "$user" },
            pipeline: [
              {
                $match: {
                  $expr: { $eq: ["$_id", "$$userId"] },
                  $or: [
                    { name: { $regex: search, $options: "i" } },
                    { email: { $regex: search, $options: "i" } },
                  ],
                },
              },
            ],
            as: "matchedUser",
          },
        },
        {
          $match: { $expr: { $gt: [{ $size: "$matchedUser" }, 0] } },
        },
      ];
    } else if (activityLogKeys.includes(filter as keyof IActivityLog)) {
      searchCondition = {
        [filter as string]: { $regex: search, $options: "i" },
      };
    }
  }

  try {
    const [activityLogs, totalLogs] = await Promise.all([
      ActivityLogModel.aggregate<IActivityLog & { user: IUser }>([
        ...additionalStages,
        { $match: searchCondition },
        { $sort: { timestamp: -1 } },
        { $skip: offset },
        { $limit: ITEMS_PER_PAGE },
        {
          $lookup: {
            from: "users",
            localField: "user",
            foreignField: "_id",
            as: "userData",
          },
        },
        { $unwind: "$userData" },
        {
          $project: {
            user: {
              _id: "$userData._id",
              name: "$userData.name",
              email: "$userData.email",
              role: "$userData.role",
            },
            logStatement: 1,
            status: 1,
            timestamp: 1,
            _id: 1,
          },
        },
      ]),
      ActivityLogModel.aggregate([
        ...additionalStages,
        { $match: searchCondition },
        { $count: "total" },
      ]),
    ]);

    const total = totalLogs.length > 0 ? totalLogs[0].total : 0;

    res.status(200).json({
      success: true,
      message: "Activity logs fetched successfully",
      result: {
        data: activityLogs,
        currentPage,
        totalPages: Math.ceil(total / ITEMS_PER_PAGE),
        totalItems: total,
      },
    });
  } catch (error) {
    processServerError(
      error,
      "Failed to fetch activity logs. Please try again.",
    );
  }
};

export const fetchEventLogs: RequestHandler = async (req, res) => {
  const { page = "1", search = "", filter = "" } = req.query;

  const ITEMS_PER_PAGE = 10;
  const currentPage = Math.max(1, parseInt(page as string));
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  let searchCondition: FilterQuery<IEventLog> = {};

  const activityLogKeys: Array<keyof IEventLog> = [
    "location",
    "logStatement",
    "status",
  ];

  if (search) {
    if (!filter || filter === "user") {
      searchCondition = {
        logStatement: { $regex: search, $options: "i" },
      };
    } else if (activityLogKeys.includes(filter as keyof IEventLog)) {
      searchCondition = {
        [filter as string]: { $regex: search, $options: "i" },
      };
    }
  }

  try {
    const [activityLogs, totalLogs] = await Promise.all([
      EventLogModel.aggregate<IActivityLog & { user: IUser }>([
        { $match: searchCondition },
        { $sort: { timestamp: -1 } },
        { $skip: offset },
        { $limit: ITEMS_PER_PAGE },
        {
          $project: {
            location: 1,
            logStatement: 1,
            status: 1,
            timestamp: 1,
            _id: 1,
          },
        },
      ]),
      EventLogModel.aggregate([
        { $match: searchCondition },
        { $count: "total" },
      ]),
    ]);

    const total = totalLogs.length > 0 ? totalLogs[0].total : 0;

    res.status(200).json({
      success: true,
      message: "Event logs fetched successfully",
      result: {
        data: activityLogs,
        currentPage,
        totalPages: Math.ceil(total / ITEMS_PER_PAGE),
        totalItems: total,
      },
    });
  } catch (error) {
    processServerError(error, "Failed to fetch event logs. Please try again.");
  }
};

export const fetchAdminDashboardUserStats: RequestHandler = async (
  req,
  res,
) => {
  try {
    const endDate = new Date();
    const startDate = getStartDate(endDate.getMonth(), endDate.getFullYear());

    const newUserData = await UserModel.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
          role: { $in: [UserRoleEnum.SIMULATION_USER, UserRoleEnum.USER] },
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

    newUserData.forEach((item) => {
      const key = `${item._id.year}-${item._id.month}`;
      if (chartData[key]) {
        chartData[key].count = item.count;
      }
    });

    const sortedChartData = sortChartData(chartData);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "User stats fetched successfully",
      result: sortedChartData,
    });
  } catch (error) {
    processServerError(
      error,
      "Failed to fetch user stats. Please try again",
    );
  }
};
