import { injectable } from 'tsyringe';
import {
  HealthCheckServiceInterface,
  HealthCheckResult,
  QuickCheckResult,
} from './interfaces/HealthCheckServiceInterface';

@injectable()
export class HealthCheckService implements HealthCheckServiceInterface {
  async checkHealth(): Promise<HealthCheckResult> {
    const timestamp = new Date().toISOString();

    const applicationCheck = this.checkApplication();

    const result: HealthCheckResult = {
      status: 'healthy',
      message: 'World Cup Bets API is running',
      timestamp,
      checks: {
        application: applicationCheck,
      },
    };

    return result;
  }

  private checkApplication(): HealthCheckResult['checks']['application'] {
    const memUsage = process.memoryUsage();
    const uptime = process.uptime();

    return {
      status: 'healthy',
      uptime: Math.floor(uptime),
      memory: {
        used: Math.round(memUsage.heapUsed / 1024 / 1024),
        total: Math.round(memUsage.heapTotal / 1024 / 1024),
        percentage: Math.round((memUsage.heapUsed / memUsage.heapTotal) * 100),
      },
    };
  }

  async quickCheck(): Promise<QuickCheckResult> {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
