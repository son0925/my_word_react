export interface Api<T> {
  httpCode: number;
  serverCode: number;
  message: string;
  data: T | null;
  redirectUrl?: string;
}