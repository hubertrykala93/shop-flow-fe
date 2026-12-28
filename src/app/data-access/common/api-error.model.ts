export interface ApiError {
  detail: string;
  code: string;
  instance: string;
  errors?: Record<string, string>;
  status: number;
  timestamp: string;
  title: string;
}
