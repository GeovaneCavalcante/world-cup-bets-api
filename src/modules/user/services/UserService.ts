import { injectable, inject } from 'tsyringe';
import { User } from '@modules/user/domain/entities/User';
import { UserRepositoryInterface } from '@modules/user/repositories/UserRepositoryInterface';
import { CreateUserDTO } from '@modules/user/services/dto/CreateUserDTO';
import { UpdateUserDTO } from '@modules/user/services/dto/UpdateUserDTO';
import { UserServiceInterface } from './interfaces/UserServiceInterface';
import {
  NotFoundException,
  ConflictException,
} from '@shared/exceptions/HttpException';

@injectable()
export class UserService implements UserServiceInterface {
  constructor(
    @inject('UserRepository')
    private userRepository: UserRepositoryInterface,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(null, 'Usuario nao encontrado');
    }
    return user;
  }

  async create(data: CreateUserDTO): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ConflictException(null, 'Email ja esta em uso');
    }

    return this.userRepository.create(data);
  }

  async update(id: string, data: UpdateUserDTO): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(null, 'Usuario nao encontrado');
    }

    if (data.email && data.email !== user.email) {
      const existingUser = await this.userRepository.findByEmail(data.email);
      if (existingUser) {
        throw new ConflictException(null, 'Email ja esta em uso');
      }
    }

    const updatedUser = await this.userRepository.update(id, data);
    if (!updatedUser) {
      throw new NotFoundException(null, 'Usuario nao encontrado');
    }

    return updatedUser;
  }

  async delete(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(null, 'Usuario nao encontrado');
    }

    await this.userRepository.delete(id);
  }
}
