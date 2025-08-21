import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";

export const pageNotFound: RequestHandler = async (_, res) => {
  res.status(StatusCodes.NOT_FOUND).json({
    message: "Route does not exist",
    success: false,
  });
};
