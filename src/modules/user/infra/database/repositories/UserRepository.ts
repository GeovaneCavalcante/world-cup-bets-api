import { injectable } from 'tsyringe';
import { Repository } from 'typeorm';
import { AppDataSource } from '@shared/infra/database';
import { User } from '@modules/user/domain/entities/User';
import { UserRepositoryInterface } from '@modules/user/repositories/UserRepositoryInterface';
import { CreateUserDTO } from '@modules/user/services/dto/CreateUserDTO';
import { UpdateUserDTO } from '@modules/user/services/dto/UpdateUserDTO';
import { UserFactory } from '@modules/user/infra/database/factories/UserFactory';

@injectable()
export class UserRepository implements UserRepositoryInterface {
  private repository: Repository<User>;

  constructor() {
    this.repository = AppDataSource.getRepository(User);
  }

  async findAll(): Promise<User[]> {
    return this.repository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({ where: { email } });
  }

  async create(data: CreateUserDTO): Promise<User> {
    const databaseDTO = UserFactory.toCreateDatabaseDTO(data);
    const user = this.repository.create(databaseDTO);
    return this.repository.save(user);
  }

  async update(id: string, data: UpdateUserDTO): Promise<User | null> {
    const user = await this.findById(id);
    if (!user) {
      return null;
    }

    const databaseDTO = UserFactory.toUpdateDatabaseDTO(data);
    Object.assign(user, databaseDTO);
    return this.repository.save(user);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
