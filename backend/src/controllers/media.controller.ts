import { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";

import { processServerError } from "../errors";
import * as OpenAIService from "../services/openai.services";
import { Log } from "../services/logger.services";
import { attemptWithRetry } from "../services/retry.services";

export const textToSpeech: RequestHandler = async (req, res) => {
  const { text } = req.body;

  try {
    const audio = await attemptWithRetry(() =>
      OpenAIService.createBase64Audio(text),
    );

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Text converted to speech",
      result: audio,
    });
  } catch (error) {
    Log.Event.interview.error("Text to speech conversion failed");
    processServerError(error, "Error converting text to speech");
  }
};
