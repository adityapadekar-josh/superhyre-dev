import { Router } from "express";

import * as mediaController from "../controllers/media.controller";
import { requestValidator, protect, authorize } from "../middlewares";
import * as generalValidator from "../validators/general.validator";
import * as mediaValidator from "../validators/media.validator";

export const mediaRouter = Router();

mediaRouter.post(
  "/text-to-speech",
  requestValidator.requestBody(mediaValidator.TextSchema),
  mediaController.textToSpeech, 
);
