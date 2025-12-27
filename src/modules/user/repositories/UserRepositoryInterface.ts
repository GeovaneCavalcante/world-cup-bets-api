import { User } from '../domain/entities/User';
import { CreateUserDTO } from '../services/dto/CreateUserDTO';
import { UpdateUserDTO } from '../services/dto/UpdateUserDTO';

export interface UserRepositoryInterface {
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserDTO): Promise<User>;
  update(id: string, data: UpdateUserDTO): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}
