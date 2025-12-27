export interface HealthCheckResult {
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

export interface QuickCheckResult {
  status: 'ok' | 'error';
  timestamp: string;
}

export interface HealthCheckServiceInterface {
  checkHealth(): Promise<HealthCheckResult>;
  quickCheck(): Promise<QuickCheckResult>;
}
