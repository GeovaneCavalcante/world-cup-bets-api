import { Request, Response } from 'express';
import { injectable, inject } from 'tsyringe';
import { BaseController } from '@shared/infra/http/controllers/BaseController';
import { AuthServiceInterface } from '@modules/auth/services/interfaces/AuthServiceInterface';
import {
  toAuthPresenter,
  toAuthTokensPresenter,
} from '../presenters/AuthPresenter';
import { HttpStatus } from '@shared/enums/HttpStatus';

@injectable()
export class AuthController extends BaseController {
  constructor(
    @inject('AuthService')
    private authService: AuthServiceInterface,
  ) {
    super();
  }

  async login(request: Request, response: Response): Promise<Response> {
    try {
      const { email, password } = request.body;
      const result = await this.authService.login({ email, password });
      return this.sendSuccess(response, {
        success: true,
        data: toAuthPresenter(result),
      });
    } catch (error) {
      return this.handleError(error, response, 'AuthController.login');
    }
  }

  async refreshToken(request: Request, response: Response): Promise<Response> {
    try {
      const { refreshToken } = request.body;
      const tokens = await this.authService.refreshToken(refreshToken);
      return this.sendSuccess(response, {
        success: true,
        data: toAuthTokensPresenter(tokens),
      });
    } catch (error) {
      return this.handleError(error, response, 'AuthController.refreshToken');
    }
  }

  async logout(request: Request, response: Response): Promise<Response> {
    try {
      const userId = request.userId;
      await this.authService.logout(userId);
      return this.sendSuccess(
        response,
        {
          success: true,
          message: 'Logout realizado com sucesso',
        },
        HttpStatus.OK,
      );
    } catch (error) {
      return this.handleError(error, response, 'AuthController.logout');
    }
  }
}
