import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";

import { CustomAPIError, processServerError } from "../errors";
import { OrganizationModel } from "../models/organization.model";
import { Log } from "../services/logger.services";

export const fetchOrganization: RequestHandler = async (req, res) => {
  const user = req.user!;

  try {
    const organization = await OrganizationModel.findOne({
      createdBy: user._id,
    });

    if (!organization) {
      throw new CustomAPIError(
        "No organization associated with the user",
        StatusCodes.NOT_FOUND,
      );
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Organization fetched successfully",
      result: organization,
    });
  } catch (error) {
    processServerError(error, "Failed to fetch organization. Please try again");
  }
};

export const createOrganization: RequestHandler = async (req, res) => {
  const { name, shortCode, description } = req.body;
  const user = req.user!;

  try {
    const existingOrganization = await OrganizationModel.findOne({
      createdBy: user._id,
    });

    if (existingOrganization) {
      throw new CustomAPIError(
        "Organization associated with the user already exits",
        StatusCodes.NOT_FOUND,
      );
    }

    await OrganizationModel.create({
      name,
      shortCode,
      description,
      createdBy: user._id,
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Organization created successfully",
    });

    Log.Activity.success(user._id, "Organization created");
  } catch (error) {
    Log.Activity.error(user._id, "Organization creation failed");

    processServerError(
      error,
      "Failed to create organization. Please try again",
    );
  }
};

export const updateOrganization: RequestHandler = async (req, res) => {
  const { name, shortCode, description } = req.body;
  const user = req.user!;

  try {
    const existingOrganization = await OrganizationModel.findOne({
      createdBy: user._id,
    });

    if (!existingOrganization) {
      throw new CustomAPIError(
        "No organization associated with the user",
        StatusCodes.NOT_FOUND,
      );
    }

    await OrganizationModel.findByIdAndUpdate(existingOrganization._id, {
      name,
      shortCode,
      description,
    });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Organization updated successfully",
    });

    Log.Activity.success(user._id, "Organization updated");
  } catch (error) {
    Log.Activity.error(user._id, "Organization update failed");
    processServerError(
      error,
      "Failed to update organization. Please try again",
    );
  }
};
