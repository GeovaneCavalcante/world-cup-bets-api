import { container } from 'tsyringe';

// Shared Services
import { HealthCheckService } from '@shared/infra/http/services/HealthCheckService';
import { HealthCheckServiceInterface } from '@shared/infra/http/services/interfaces/HealthCheckServiceInterface';

// User Module
import { UserRepository } from '@modules/user/infra/database/repositories/UserRepository';
import { UserRepositoryInterface } from '@modules/user/repositories/UserRepositoryInterface';
import { UserService } from '@modules/user/services/UserService';
import { UserServiceInterface } from '@modules/user/services/interfaces/UserServiceInterface';

// Auth Module
import { AuthService } from '@modules/auth/services/AuthService';
import { AuthServiceInterface } from '@modules/auth/services/interfaces/AuthServiceInterface';

// Shared Services
container.registerSingleton<HealthCheckServiceInterface>(
  'HealthCheckService',
  HealthCheckService,
);

// Repositories
container.registerSingleton<UserRepositoryInterface>(
  'UserRepository',
  UserRepository,
);

// Services
container.registerSingleton<UserServiceInterface>('UserService', UserService);
container.registerSingleton<AuthServiceInterface>('AuthService', AuthService);
