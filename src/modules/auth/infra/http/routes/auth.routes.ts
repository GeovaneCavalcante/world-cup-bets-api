import { Router } from 'express';
import { container } from 'tsyringe';
import { AuthController } from '../controllers/AuthController';
import { validateRequest } from '@shared/infra/http/middlewares/ValidationMiddleware';
import { loginValidation } from '../validations/loginValidation';
import { refreshTokenValidation } from '../validations/refreshTokenValidation';
import { authMiddleware } from '@shared/infra/http/middlewares/AuthMiddleware';

const authRoutes = Router();
const controller = container.resolve(AuthController);

// Rotas publicas
authRoutes.post(
  '/login',
  validateRequest(loginValidation, 'body'),
  (req, res) => controller.login(req, res),
);

// Rotas autenticadas
authRoutes.post(
  '/refresh-token',
  authMiddleware,
  validateRequest(refreshTokenValidation, 'body'),
  (req, res) => controller.refreshToken(req, res),
);

authRoutes.post('/logout', authMiddleware, (req, res) =>
  controller.logout(req, res),
);

export { authRoutes };
