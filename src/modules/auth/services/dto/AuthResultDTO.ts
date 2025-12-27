import { AuthTokensDTO } from './AuthTokensDTO';

export interface AuthUserDTO {
  id: string;
  name: string;
  surname: string;
  email: string;
}

export interface AuthResultDTO {
  user: AuthUserDTO;
  tokens: AuthTokensDTO;
}
