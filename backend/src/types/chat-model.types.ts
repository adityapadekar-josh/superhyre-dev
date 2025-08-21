export type TChatModelEnvironment = {
  temperature: number;
  max_tokens: number;
  top_p: number;
  frequency_penalty: number;
  presence_penalty: number;
};

export type TPromptContent = [string, string][];

export type TTokenUsage = {
  completionTokens: number;
  promptTokens: number;
  totalTokens: number;
};
