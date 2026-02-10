import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils";
import { env } from "../config";

interface ErrorWithStatus {
  statusCode?: number;
  message?: string;
}

export const errorHandler = (
  err: ErrorWithStatus | ApiError | Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = 500;
  let message = "Internal server error";

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if ("statusCode" in err && err.statusCode) {
    statusCode = err.statusCode;
    message = err.message ?? message;
  } else if (err instanceof Error) {
    message = err.message;
  }

  // Log full error in development
  if (env.NODE_ENV === "development") {
    console.error("Error:", err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(env.NODE_ENV === "development" && {
      stack: err instanceof Error ? err.stack : undefined,
    }),
  });
};

export const notFoundHandler = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};
