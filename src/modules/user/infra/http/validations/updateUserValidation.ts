import { z } from 'zod';

export const updateUserValidation = z.object({
  firstName: z.string().min(1).max(100, 'Nome muito longo').optional(),
  lastName: z.string().min(1).max(100, 'Sobrenome muito longo').optional(),
  email: z.string().email('Email invalido').optional(),
  password: z
    .string()
    .min(6, 'Senha deve ter no minimo 6 caracteres')
    .max(100, 'Senha muito longa')
    .optional(),
});

export type UpdateUserValidation = z.infer<typeof updateUserValidation>;
