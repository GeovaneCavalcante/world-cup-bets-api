import { Router } from 'express';
import { container } from 'tsyringe';
import { HealthCheckController } from '../controllers/HealthCheckController';
import { authRoutes } from '@modules/auth/infra/http/routes/auth.routes';
import { userRoutes } from '@modules/user/infra/http/routes/user.routes';

const routes = Router();
const healthCheckController = container.resolve(HealthCheckController);

// Health check endpoints
routes.get('/healthcheck', (req, res) =>
  healthCheckController.checkHealth(req, res),
);
routes.get('/healthcheck/live', (req, res) =>
  healthCheckController.quickCheck(req, res),
);

// API Routes
routes.use('/auth', authRoutes);
routes.use('/users', userRoutes);

export { routes };
