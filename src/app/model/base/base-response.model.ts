export interface BaseResponse<T> {
  status: string;
  message: string;
  data: T;
  timestamp: string;
  errorCode?: string;
  errorDetails?: string;
}
