// import { ScheduleOptions } from "../types/schedule.types";

// const defaultOptions: ScheduleOptions = {
//   timeout: 15 * 60 * 60 * 1000,
//   jobName: "Anonymous Job",
// };

// export const scheduleJob = async <T>(
//   operation: () => Promise<T>,
//   options: ScheduleOptions = {},
// ): Promise<T> => {
//   const scheduleOptions = { ...defaultOptions, ...options };

//   const executeWithTimeout = async (): Promise<T> => {
//     return new Promise((resolve, reject) => {
//       const timeoutId = setTimeout(() => {
//         reject(new Error(`Job ${jobName} timed out after ${timeout}ms`));
//       }, timeout);

//       operation()
//         .then((result) => {
//           clearTimeout(timeoutId);
//           resolve(result);
//         })
//         .catch((error) => {
//           clearTimeout(timeoutId);
//           reject(error);
//         });
//     });
//   };

//   try {
//     logger.info("Starting job execution");

//     const result = await attemptWithRetry(
//       async () => {
//         metadata.attempts++;
//         logger.info(`Attempt ${metadata.attempts}`);
//         return executeWithTimeout();
//       },
//       {
//         ...retryOptions,
//         shouldRetry: (error) => {
//           const shouldRetry = retryOptions.shouldRetry?.(error) ?? true;
//           if (shouldRetry) {
//             logger.info("Operation failed, will retry");
//           }
//           return shouldRetry;
//         },
//       },
//     );

//     const duration = Date.now() - metadata.startTime;
//     logger.info(`Completed successfully in ${duration}ms`);
//     onSuccess?.(result);

//     return result;
//   } catch (error) {
//     const duration = Date.now() - metadata.startTime;
//     logger.error(`Failed after ${duration}ms`, error);
//     onError?.(error as Error);
//     throw error;
//   }
// };
