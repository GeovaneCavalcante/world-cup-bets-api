import { injectable, inject } from 'tsyringe';
import jwt, { SignOptions } from 'jsonwebtoken';
import { AuthServiceInterface } from './interfaces/AuthServiceInterface';
import { LoginDTO } from '@modules/auth/services/dto/LoginDTO';
import { AuthTokensDTO } from '@modules/auth/services/dto/AuthTokensDTO';
import { AuthResultDTO } from '@modules/auth/services/dto/AuthResultDTO';
import { UserRepositoryInterface } from '@modules/user/repositories/UserRepositoryInterface';
import {
  UnauthorizedException,
  BadRequestException,
} from '@shared/exceptions/HttpException';

interface JwtPayload {
  userId: string;
  email: string;
}

@injectable()
export class AuthService implements AuthServiceInterface {
  constructor(
    @inject('UserRepository')
    private userRepository: UserRepositoryInterface,
  ) {}

  async login(data: LoginDTO): Promise<AuthResultDTO> {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new UnauthorizedException(null, 'Credenciais invalidas');
    }

    const isPasswordValid = await user.comparePassword(data.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException(null, 'Credenciais invalidas');
    }

    const tokens = this.generateTokens(user.id, user.email);

    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
      tokens,
    };
  }

  async refreshToken(refreshToken: string): Promise<AuthTokensDTO> {
    try {
      const secret = process.env.JWT_REFRESH_SECRET || 'refresh-secret';
      const decoded = jwt.verify(refreshToken, secret) as JwtPayload;

      const user = await this.userRepository.findById(decoded.userId);
      if (!user) {
        throw new UnauthorizedException(null, 'Token invalido');
      }

      return this.generateTokens(user.id, user.email);
    } catch {
      throw new BadRequestException(null, 'Token de refresh invalido');
    }
  }

  async logout(_userId: string): Promise<void> {
    // Em uma implementacao mais completa, invalidariamos os tokens
    // armazenando-os em uma blacklist (Redis, banco de dados, etc.)
    // Por enquanto, o cliente deve simplesmente descartar os tokens
    return;
  }

  private generateTokens(userId: string, email: string): AuthTokensDTO {
    const accessSecret = process.env.JWT_SECRET || 'secret';
    const refreshSecret = process.env.JWT_REFRESH_SECRET || 'refresh-secret';
    const accessExpiresIn = process.env.JWT_EXPIRES_IN || '1d';
    const refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

    const payload: JwtPayload = { userId, email };

    const accessToken = jwt.sign(payload, accessSecret, {
      expiresIn: accessExpiresIn,
    } as SignOptions);

    const refreshToken = jwt.sign(payload, refreshSecret, {
      expiresIn: refreshExpiresIn,
    } as SignOptions);

    return { accessToken, refreshToken };
  }
}
