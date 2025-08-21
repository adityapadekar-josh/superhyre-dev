import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";

import { envConfig } from "../config/env.config";
import {
  TChatModelEnvironment,
  TPromptContent,
} from "../types/chat-model.types";

export const initializeChatChain = (
  modelName: string,
  environment: TChatModelEnvironment,
  promptContent: TPromptContent,
) => {
  const chatModel = new ChatOpenAI({
    apiKey: envConfig.openAiApiKey,
    modelName,
    ...environment,
  });

  const prompt = ChatPromptTemplate.fromMessages(promptContent);

  return prompt.pipe(chatModel);
};
