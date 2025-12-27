import { HttpStatus } from '@shared/enums/HttpStatus';

/**
 * Base HTTP Exception class
 * All custom HTTP exceptions should extend this class
 */
export class HttpException extends Error {
  public readonly statusCode: number;

  public readonly details?: unknown;

  constructor(message: string, statusCode: number, details?: unknown) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * 400 Bad Request
 * The server cannot process the request due to client error
 */
export class BadRequestException extends HttpException {
  constructor(details?: unknown, message = 'Requisicao invalida') {
    super(message, HttpStatus.BAD_REQUEST, details);
  }
}

/**
 * 401 Unauthorized
 * Authentication is required and has failed or has not been provided
 */
export class UnauthorizedException extends HttpException {
  constructor(details?: unknown, message = 'Nao autorizado') {
    super(message, HttpStatus.UNAUTHORIZED, details);
  }
}

/**
 * 403 Forbidden
 * The client does not have access rights to the content
 */
export class ForbiddenException extends HttpException {
  constructor(details?: unknown, message = 'Acesso negado') {
    super(message, HttpStatus.FORBIDDEN, details);
  }
}

/**
 * 404 Not Found
 * The server cannot find the requested resource
 */
export class NotFoundException extends HttpException {
  constructor(details?: unknown, message = 'Recurso nao foi encontrado') {
    super(message, HttpStatus.NOT_FOUND, details);
  }
}

/**
 * 409 Conflict
 * The request conflicts with the current state of the server
 */
export class ConflictException extends HttpException {
  constructor(details?: unknown, message = 'Conflito') {
    super(message, HttpStatus.CONFLICT, details);
  }
}

/**
 * 422 Unprocessable Entity
 * The request was well-formed but contains semantic errors
 */
export class ValidationException extends HttpException {
  constructor(details?: unknown, message = 'Dados invalidos') {
    super(message, HttpStatus.UNPROCESSABLE_ENTITY, details);
  }
}

/**
 * 500 Internal Server Error
 * A generic error message for unexpected server errors
 */
export class InternalServerErrorException extends HttpException {
  constructor(details?: unknown, message = 'Erro interno do servidor') {
    super(message, HttpStatus.INTERNAL_SERVER_ERROR, details);
  }
}
