import { AuthResultDTO, AuthTokensDTO } from '@modules/auth/services/dto';

export interface AuthTokensPresenter {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUserPresenter {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface AuthPresenter {
  user: AuthUserPresenter;
  tokens: AuthTokensPresenter;
}

export function toAuthPresenter(result: AuthResultDTO): AuthPresenter {
  return {
    user: {
      id: result.user.id,
      firstName: result.user.firstName,
      lastName: result.user.lastName,
      email: result.user.email,
    },
    tokens: {
      accessToken: result.tokens.accessToken,
      refreshToken: result.tokens.refreshToken,
    },
  };
}

export function toAuthTokensPresenter(
  tokens: AuthTokensDTO,
): AuthTokensPresenter {
  return {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  };
}
