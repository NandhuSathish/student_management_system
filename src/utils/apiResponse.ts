import { Response } from "express";

interface ApiResponsePayload<T> {
  success: boolean;
  message: string;
  data?: T;
}

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T
): void => {
  const payload: ApiResponsePayload<T> = { success: true, message };
  if (data !== undefined) payload.data = data;
  res.status(statusCode).json(payload);
};
