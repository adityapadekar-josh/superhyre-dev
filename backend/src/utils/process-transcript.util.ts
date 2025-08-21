import { TPromptContent } from "../types/chat-model.types";
import { TTranscriptMessage } from "../types/media.types";

export const interviewTranscriptToString = (
  transcript: TPromptContent,
): string => {
  let result: string = "";

  for (const item of transcript) {
    result += `${item[0] === "assistant" ? "Interviewer" : "Candidate"} : ${item[1]}\n\n`;
  }

  return result;
};

export const processTranscript = (
  transcript: TPromptContent,
): TTranscriptMessage[] => {
  const result: TTranscriptMessage[] = [];

  for (const item of transcript) {
    result.push({
      author: item[0] === "assistant" ? "Interviewer" : "Candidate",
      message: item[1],
    });
  }

  return result;
};

export const convertTranscriptToString = (
  transcript: TTranscriptMessage[],
): string => {
  let result: string = "";

  for (const item of transcript) {
    result += `${item.author} : ${item.message}\n\n`;
  }

  return result;
};
