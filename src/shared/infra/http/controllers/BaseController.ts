import { Response } from 'express';
import { logger } from '@shared/utils/logger';
import { HttpException } from '@shared/exceptions/HttpException';
import { HttpStatus } from '@shared/enums/HttpStatus';

/**
 * Base controller class with standard error handling
 * All HTTP controllers should extend this class to ensure consistent error handling
 */
export abstract class BaseController {
  /**
   * Handle errors in a standardized way across all controllers
   * Supports custom HttpException for specific status codes
   * @param error The error that occurred
   * @param response Express response object
   * @param context Additional context for logging (e.g., controller name, method name)
   * @returns Response with error details
   */
  protected handleError(
    error: unknown,
    response: Response,
    context: string,
  ): Response {
    // Handle custom HTTP exceptions with specific status codes
    if (error instanceof HttpException) {
      logger.warn(`[${context}] HTTP Exception`, {
        statusCode: error.statusCode,
        message: error.message,
        details: error.details,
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

    // Handle unexpected errors as 500 Internal Server Error
    logger.error(`[${context}] Unexpected error occurred`, error as Error);

    const errorResponse: Record<string, unknown> = {
      success: false,
      message: 'Erro interno do servidor',
    };

    // Add stack trace only in development
    if (process.env.NODE_ENV === 'development' && error instanceof Error) {
      errorResponse.stack = error.stack;
    }

    return response
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json(errorResponse);
  }

  /**
   * Send a successful JSON response
   * @param response Express response object
   * @param data Data to send in the response
   * @param statusCode HTTP status code (default: 200)
   * @returns Response with data
   */
  protected sendSuccess<T>(
    response: Response,
    data: T,
    statusCode: HttpStatus = HttpStatus.OK,
  ): Response {
    return response.status(statusCode).json(data);
  }
}
