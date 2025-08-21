import { RetryOptions } from "./retry.types";

export interface ScheduleOptions extends RetryOptions {
  timeout?: number;
  jobName?: string;
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
}
