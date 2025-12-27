import { Router } from 'express';
import { container } from 'tsyringe';
import { UserController } from '../controllers/UserController';
import { validateRequest } from '@shared/infra/http/middlewares/ValidationMiddleware';
import { createUserValidation } from '../validations/createUserValidation';
import { updateUserValidation } from '../validations/updateUserValidation';
import { authMiddleware } from '@shared/infra/http/middlewares/AuthMiddleware';

const userRoutes = Router();
const controller = container.resolve(UserController);

// Rotas publicas
userRoutes.post(
  '/',
  validateRequest(createUserValidation, 'body'),
  (req, res) => controller.create(req, res),
);

// Rotas autenticadas
userRoutes.get('/me', authMiddleware, (req, res) => controller.me(req, res));
userRoutes.put(
  '/me',
  authMiddleware,
  validateRequest(updateUserValidation, 'body'),
  (req, res) => controller.update(req, res),
);
userRoutes.delete('/me', authMiddleware, (req, res) =>
  controller.deleteMe(req, res),
);

userRoutes.get('/', authMiddleware, (req, res) => controller.list(req, res));
userRoutes.get('/:id', authMiddleware, (req, res) => controller.show(req, res));
userRoutes.delete('/:id', authMiddleware, (req, res) =>
  controller.delete(req, res),
);

export { userRoutes };
