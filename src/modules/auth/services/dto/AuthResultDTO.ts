import { AuthTokensDTO } from './AuthTokensDTO';

export interface AuthUserDTO {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface AuthResultDTO {
  user: AuthUserDTO;
  tokens: AuthTokensDTO;
}
