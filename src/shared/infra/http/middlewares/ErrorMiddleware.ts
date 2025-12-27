import { Request, Response, NextFunction } from 'express';
import { logger } from '@shared/utils/logger';
import { HttpException } from '@shared/exceptions/HttpException';

export class ErrorMiddleware {
  public static handleError(
    error: Error,
    request: Request,
    response: Response,
    _next: NextFunction,
  ): Response {
    logger.error('[ErrorMiddleware] Error caught', error, {
      method: request.method,
      path: request.path,
      query: request.query,
      body: request.body,
      errorName: error.name,
    });

    if (error instanceof HttpException) {
      logger.warn('[ErrorMiddleware] HTTP exception', {
        message: error.message,
        statusCode: error.statusCode,
        details: error.details,
        path: request.path,
      });

      const errorResponse: Record<string, unknown> = {
        success: false,
        message: error.message,
      };

      // Only include details if it's a non-empty array
      if (
        error.details &&
        Array.isArray(error.details) &&
        error.details.length > 0
      ) {
        errorResponse.details = error.details;
      }

      return response.status(error.statusCode).json(errorResponse);
    }

    return response.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
    });
  }
}
