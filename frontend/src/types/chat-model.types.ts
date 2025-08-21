export type PromptContent = [string, string][];

export type TokenUsage = {
  completionTokens: number;
  promptTokens: number;
  totalTokens: number;
};
