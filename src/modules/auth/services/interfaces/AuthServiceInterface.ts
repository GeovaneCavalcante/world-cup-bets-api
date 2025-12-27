import { LoginDTO } from '@modules/auth/services/dto/LoginDTO';
import { AuthTokensDTO } from '@modules/auth/services/dto/AuthTokensDTO';
import { AuthResultDTO } from '@modules/auth/services/dto/AuthResultDTO';

export interface AuthServiceInterface {
  login(data: LoginDTO): Promise<AuthResultDTO>;
  refreshToken(refreshToken: string): Promise<AuthTokensDTO>;
  logout(userId: string): Promise<void>;
}
