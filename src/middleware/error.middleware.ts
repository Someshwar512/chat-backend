import { ErrorRequestHandler } from 'express';
import { AppError } from '../common/errors/app-error';
import { isProduction } from '../config/env';

export const errorMiddleware: ErrorRequestHandler = (error: unknown, req, res, _next) => {
  const appError = error instanceof AppError ? error : new AppError('Internal server error', 500, false);
  if (!appError.isOperational || appError.statusCode >= 500) {
    console.error({
      requestId: req.requestId,
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: !isProduction && error instanceof Error ? error.stack : undefined
    });
  }

  res.status(appError.statusCode).json({
    success: false,
    message: appError.message,
    requestId: req.requestId,
    ...(isProduction ? {} : { stack: error instanceof Error ? error.stack : undefined })
  });
};
