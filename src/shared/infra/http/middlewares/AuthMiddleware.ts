import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UnauthorizedException } from '@shared/exceptions/HttpException';

interface JwtPayload {
  userId: string;
  email: string;
}

export function authMiddleware(
  request: Request,
  _response: Response,
  next: NextFunction,
): void {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    throw new UnauthorizedException(null, 'Token nao fornecido');
  }

  const [scheme, token] = authHeader.split(' ');

  if (!/^Bearer$/i.test(scheme) || !token) {
    throw new UnauthorizedException(null, 'Token mal formatado');
  }

  try {
    const secret = process.env.JWT_SECRET || 'secret';
    const decoded = jwt.verify(token, secret) as JwtPayload;

    request.userId = decoded.userId;

    return next();
  } catch {
    throw new UnauthorizedException(null, 'Token invalido ou expirado');
  }
}
