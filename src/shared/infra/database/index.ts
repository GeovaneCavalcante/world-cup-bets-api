import { AppDataSource } from './data-source';
import { logger } from '@shared/utils/logger';

export async function initializeDatabase(): Promise<void> {
  try {
    await AppDataSource.initialize();
    logger.info('[Database] PostgreSQL connection established successfully');
  } catch (error) {
    logger.error(
      '[Database] Error connecting to PostgreSQL',
      error instanceof Error ? error : new Error(String(error)),
    );
    throw error;
  }
}

export { AppDataSource };
