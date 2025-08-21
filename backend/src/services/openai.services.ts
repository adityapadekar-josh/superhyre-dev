import OpenAI from "openai";

import { envConfig } from "../config/env.config";

export const openAI = new OpenAI({
  apiKey: envConfig.openAiApiKey,
});

export const createBase64Audio = async (text: string) => {
  const mp3 = await openAI.audio.speech.create({
    model: "tts-1",
    voice: "nova",
    input: text,
  });

  const base64Audio = Buffer.from(await mp3.arrayBuffer()).toString("base64");

  return base64Audio;
};
