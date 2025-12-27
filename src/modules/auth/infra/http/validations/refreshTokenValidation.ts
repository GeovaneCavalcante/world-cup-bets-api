import { z } from 'zod';

export const refreshTokenValidation = z.object({
  refreshToken: z.string().min(1, 'Refresh token e obrigatorio'),
});

export type RefreshTokenValidation = z.infer<typeof refreshTokenValidation>;
