import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { ValidationException } from '@shared/exceptions/HttpException';

/**
 * Generic middleware for validating request data using Zod schemas
 * Supports three modes:
 * 1. Single source validation: Pass 'query', 'body', or 'params' as source
 * 2. Full request validation: Pass 'all' to validate { query, params, body } together
 * 3. Legacy mode (default): Without source, validates query only (for backward compatibility)
 *
 * @param schema Zod schema to validate against
 * @param source Source of data ('query', 'body', 'params', 'all'). Defaults to 'query'.
 * @returns Express middleware function
 *
 * @example
 * // Full request validation (recommended pattern for new code)
 * const schema = z.object({
 *   query: z.object({ companyId: z.string().transform(Number) }),
 *   params: z.object({}),
 *   body: z.object({}),
 * });
 * router.get('/users', validateRequest(schema, 'all'), controller.list);
 *
 * // Single source validation
 * router.post('/users', validateRequest(createUserBodySchema, 'body'), controller.create);
 *
 * // Legacy mode (query only) - for backward compatibility
 * router.get('/users', validateRequest(querySchema), controller.list);
 */
export function validateRequest<T extends z.ZodTypeAny>(
  schema: T,
  source: 'query' | 'body' | 'params' | 'all' = 'query',
) {
  return (request: Request, response: Response, next: NextFunction): void => {
    try {
      if (source === 'all') {
        // Full request validation (validates query, params, body together)
        const validatedData = schema.parse({
          query: request.query,
          params: request.params,
          body: request.body,
        });

        // Replace each source with validated and transformed data
        request.query = validatedData.query;
        request.params = validatedData.params;
        request.body = validatedData.body;
      } else {
        // Single source validation
        const validatedData = schema.parse(request[source]);
        request[source] = validatedData as any;
      }

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const details = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message,
          code: 'VALIDATION_ERROR',
        }));

        throw new ValidationException(details, 'Dados invalidos');
      }
      throw error;
    }
  };
}
