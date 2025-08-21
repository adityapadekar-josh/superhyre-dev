import { RetryOptions } from "../types/retry.types";
import { sleep } from "../utils/general.utils";

const defaultOptions: RetryOptions = {
  maxRetries: 3,
  retryDelay: 1000,
  exponentialBackoff: true,
  shouldRetry: () => true,
};

export const attemptWithRetry = async <T>(
  operation: () => Promise<T>,
  options: RetryOptions = {},
): Promise<T> => {
  const retryOptions = { ...defaultOptions, ...options };
  let lastError: any;

  for (let attempt = 0; attempt < retryOptions.maxRetries!; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (
        !retryOptions.shouldRetry!(error) ||
        attempt === retryOptions.maxRetries! - 1
      ) {
        throw error;
      }

      const delay = retryOptions.exponentialBackoff
        ? retryOptions.retryDelay! * Math.pow(2, attempt)
        : retryOptions.retryDelay!;

      await sleep(delay);
    }
  }

  throw lastError;
};
