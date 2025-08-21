import { AxiosResponse } from "axios";

import { api } from "@/config/axios.config";
import { CustomApiResponse } from "@/types/axios.types";

export const textToSpeech = async (
  text: string,
): Promise<AxiosResponse<CustomApiResponse<string>>> => {
  return api.post("/media/text-to-speech", { text });
};
