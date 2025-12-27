import { Request, Response } from 'express';
import { inject, injectable } from 'tsyringe';
import { HttpStatus } from '@shared/enums/HttpStatus';
import { BaseController } from './BaseController';
import { HealthCheckService } from '../services/HealthCheckService';
import { HealthCheckPresenter } from '../presenters/HealthCheckPresenter';
import { QuickCheckPresenter } from '../presenters/QuickCheckPresenter';

@injectable()
export class HealthCheckController extends BaseController {
  constructor(
    @inject('HealthCheckService')
    private healthCheckService: HealthCheckService,
  ) {
    super();
  }

  /**
   * GET /healthcheck
   * Comprehensive health check with application metrics
   * Used for readiness probes
   */
  async checkHealth(request: Request, response: Response): Promise<Response> {
    try {
      const healthResult = await this.healthCheckService.checkHealth();

      const statusCode =
        healthResult.status === 'healthy'
          ? HttpStatus.OK
          : HttpStatus.SERVICE_UNAVAILABLE;

      const responseData: HealthCheckPresenter = {
        ...healthResult,
      };

      return this.sendSuccess(response, responseData, statusCode);
    } catch (error) {
      return this.handleError(
        error,
        response,
        'HealthCheckController.checkHealth',
      );
    }
  }

  /**
   * GET /healthcheck/live
   * Quick health check for liveness probes (faster, less detailed)
   * Only checks if application can respond
   */
  async quickCheck(request: Request, response: Response): Promise<Response> {
    try {
      const quickResult = await this.healthCheckService.quickCheck();

      const statusCode =
        quickResult.status === 'ok'
          ? HttpStatus.OK
          : HttpStatus.SERVICE_UNAVAILABLE;

      const responseData: QuickCheckPresenter = {
        ...quickResult,
      };

      return this.sendSuccess(response, responseData, statusCode);
    } catch (error) {
      return this.handleError(
        error,
        response,
        'HealthCheckController.quickCheck',
      );
    }
  }
}
