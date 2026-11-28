import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const isProd = process.env.NODE_ENV === 'production';

  console.error(`[Error Handler] ${err.name || 'Error'}: ${err.message}`);

  // Never expose stack traces or internal error details to clients
  const clientMessage = isProd
    ? 'An unexpected error occurred while analyzing the offer.'
    : err.message || 'An unexpected error occurred while analyzing the offer.';

  res.status(statusCode).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_SERVER_ERROR',
      message: clientMessage
    }
  });
};