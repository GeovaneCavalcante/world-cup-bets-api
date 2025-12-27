import { Request, Response } from 'express';
import { injectable, inject } from 'tsyringe';
import { BaseController } from '@shared/infra/http/controllers/BaseController';
import { UserServiceInterface } from '@modules/user/services/interfaces/UserServiceInterface';
import {
  toUserPresenter,
  toUserListPresenter,
} from '../presenters/UserPresenter';
import { HttpStatus } from '@shared/enums/HttpStatus';

@injectable()
export class UserController extends BaseController {
  constructor(
    @inject('UserService')
    private userService: UserServiceInterface,
  ) {
    super();
  }

  async list(_request: Request, response: Response): Promise<Response> {
    try {
      const users = await this.userService.findAll();
      return this.sendSuccess(response, {
        success: true,
        data: toUserListPresenter(users),
      });
    } catch (error) {
      return this.handleError(error, response, 'UserController.list');
    }
  }

  async show(request: Request, response: Response): Promise<Response> {
    try {
      const { id } = request.params;
      const user = await this.userService.findById(id);
      return this.sendSuccess(response, {
        success: true,
        data: toUserPresenter(user),
      });
    } catch (error) {
      return this.handleError(error, response, 'UserController.show');
    }
  }

  async me(request: Request, response: Response): Promise<Response> {
    try {
      const userId = request.userId;
      const user = await this.userService.findById(userId);
      return this.sendSuccess(response, {
        success: true,
        data: toUserPresenter(user),
      });
    } catch (error) {
      return this.handleError(error, response, 'UserController.me');
    }
  }

  async create(request: Request, response: Response): Promise<Response> {
    try {
      const { firstName, lastName, email, password } = request.body;
      const user = await this.userService.create({
        firstName,
        lastName,
        email,
        password,
      });
      return this.sendSuccess(
        response,
        {
          success: true,
          data: toUserPresenter(user),
        },
        HttpStatus.CREATED,
      );
    } catch (error) {
      return this.handleError(error, response, 'UserController.create');
    }
  }

  async update(request: Request, response: Response): Promise<Response> {
    try {
      const userId = request.userId;
      const { firstName, lastName, email, password } = request.body;
      const user = await this.userService.update(userId, {
        firstName,
        lastName,
        email,
        password,
      });
      return this.sendSuccess(response, {
        success: true,
        data: toUserPresenter(user),
      });
    } catch (error) {
      return this.handleError(error, response, 'UserController.update');
    }
  }

  async delete(request: Request, response: Response): Promise<Response> {
    try {
      const { id } = request.params;
      await this.userService.delete(id);
      return this.sendSuccess(response, {
        success: true,
        message: 'Usuario removido com sucesso',
      });
    } catch (error) {
      return this.handleError(error, response, 'UserController.delete');
    }
  }

  async deleteMe(request: Request, response: Response): Promise<Response> {
    try {
      const userId = request.userId;
      await this.userService.delete(userId);
      return this.sendSuccess(response, {
        success: true,
        message: 'Usuario removido com sucesso',
      });
    } catch (error) {
      return this.handleError(error, response, 'UserController.deleteMe');
    }
  }
}
