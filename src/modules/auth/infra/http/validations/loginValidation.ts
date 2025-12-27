import { z } from 'zod';

export const loginValidation = z.object({
  email: z.string().email('Email invalido'),
  password: z.string().min(1, 'Senha e obrigatoria'),
});

export type LoginValidation = z.infer<typeof loginValidation>;
