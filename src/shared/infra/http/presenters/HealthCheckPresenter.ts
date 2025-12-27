/**
 * Health Check Presenter - HTTP response format
 * Used for GET /healthcheck endpoint
 * Comprehensive health check with application metrics
 */
export interface HealthCheckPresenter {
  status: 'healthy' | 'unhealthy';
  message: string;
  timestamp: string;
  checks: {
    application: {
      status: 'healthy';
      uptime: number;
      memory: {
        used: number;
        total: number;
        percentage: number;
      };
    };
  };
}
