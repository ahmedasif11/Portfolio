import type { Request, Response, NextFunction } from "express";
import { config } from "../config";

export interface ApiError extends Error {
  statusCode?: number;
}

export function errorHandler(
  err: ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err.statusCode ?? 500;
  const message =
    config.env === "production" && statusCode === 500
      ? "Internal server error"
      : err.message;

  if (config.env !== "production") {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    error: message,
  });
}
