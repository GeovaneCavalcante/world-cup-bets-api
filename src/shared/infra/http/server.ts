import express from 'express';
import cors from 'cors';
import 'reflect-metadata';
import 'express-async-errors';
import dotenv from 'dotenv';

dotenv.config();

import { initializeDatabase } from '@shared/infra/database';
import '@shared/container';

import { routes } from './routes';
import { ErrorMiddleware } from './middlewares/ErrorMiddleware';
import { logger } from '@shared/utils/logger';
import { setupSwagger } from './swagger/swagger';

const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(cors());

// Swagger documentation
setupSwagger(app);

app.use(routes);

app.use(ErrorMiddleware.handleError);

const port = process.env.APP_PORT || 3000;

async function bootstrap(): Promise<void> {
  logger.info('[Server] Starting World Cup Bets API service', {
    port,
    nodeEnv: process.env.NODE_ENV,
  });

  try {
    await initializeDatabase();

    app.listen(port, () => {
      logger.info('[Server] World Cup Bets API service started successfully', {
        port,
        healthcheck: `http://localhost:${port}/healthcheck`,
        liveness: `http://localhost:${port}/healthcheck/live`,
        swagger: `http://localhost:${port}/api-docs`,
      });
    });
  } catch (error) {
    logger.error(
      '[Server] Failed to start server',
      error instanceof Error ? error : new Error(String(error)),
    );
    process.exit(1);
  }
}

bootstrap();
