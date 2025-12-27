import { z } from 'zod';

export const createUserValidation = z.object({
  firstName: z
    .string()
    .min(1, 'Nome e obrigatorio')
    .max(100, 'Nome muito longo'),
  lastName: z
    .string()
    .min(1, 'Sobrenome e obrigatorio')
    .max(100, 'Sobrenome muito longo'),
  email: z.string().email('Email invalido'),
  password: z
    .string()
    .min(6, 'Senha deve ter no minimo 6 caracteres')
    .max(100, 'Senha muito longa'),
});

export type CreateUserValidation = z.infer<typeof createUserValidation>;
