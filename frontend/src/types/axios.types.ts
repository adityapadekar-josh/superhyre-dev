export interface CustomApiResponse<Result> {
  success: boolean;
  message: string;
  result: Result;
}
