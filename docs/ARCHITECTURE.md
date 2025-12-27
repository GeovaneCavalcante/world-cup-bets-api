# Arquitetura e Padroes do Projeto

Este documento descreve os padroes arquiteturais e de desenvolvimento que devem ser seguidos neste projeto.

## Principios de Arquitetura

### Dependency Inversion Principle (DIP)

Este projeto segue o principio de inversao de dependencia:

> "Modulos de alto nivel nao devem depender de modulos de baixo nivel. Ambos devem depender de abstracoes."

**Regras:**

1. **Services** dependem de **interfaces** de repositorios, nunca de implementacoes
2. **Interfaces de repositorios** usam **Service DTOs**, nunca Database DTOs
3. **Implementacoes de repositorios** fazem a conversao de DTOs internamente
4. **Controllers** dependem de **interfaces** de services

### Diagrama de Dependencias

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           HTTP LAYER                                     │
│                                                                          │
│   Request DTO ──> Controller ──> ServiceInterface                        │
│                        │               ▲                                 │
│                        │               │ (depende de abstracao)          │
│                        ▼               │                                 │
│                   Presenter ───────────┘                                 │
└────────────────────────┬────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         SERVICE LAYER                                    │
│                                                                          │
│   ServiceDTO ──> Service ──> RepositoryInterface                         │
│                      │              ▲                                    │
│                      │              │ (depende de abstracao)             │
│                      ▼              │                                    │
│                  ServiceDTO ────────┘                                    │
└────────────────────────┬────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      INFRASTRUCTURE LAYER                                │
│                                                                          │
│   ServiceDTO ──> Repository ──> Factory ──> DatabaseDTO ──> Database     │
│                      │                                                   │
│                      │ (implementa interface)                            │
│                      ▼                                                   │
│                   Entity                                                 │
└─────────────────────────────────────────────────────────────────────────┘
```

### Regras de Import Entre Camadas

| Origem | Pode Importar | NAO Pode Importar |
|--------|---------------|-------------------|
| `controllers/` | `services/interfaces/`, `presenters/`, `@shared/` | `services/*.ts`, `repositories/`, `infra/database/` |
| `presenters/` | `services/dto/`, `domain/entities/` | `infra/database/`, `controllers/` |
| `services/*.ts` | `services/interfaces/`, `services/dto/`, `repositories/*Interface.ts`, `domain/` | `infra/database/`, `infra/http/` |
| `services/interfaces/` | `services/dto/`, `domain/entities/` | `infra/`, `controllers/` |
| `repositories/*Interface.ts` | `services/dto/`, `domain/entities/` | `infra/database/dto/`, `infra/database/repositories/` |
| `infra/database/repositories/` | `repositories/*Interface.ts`, `services/dto/`, `infra/database/dto/`, `infra/database/factories/`, `domain/` | `services/*.ts`, `controllers/` |
| `infra/database/factories/` | `services/dto/`, `infra/database/dto/` | `services/*.ts`, `repositories/` |

## Estrutura de Pastas

```
src/
├── modules/                    # Modulos de dominio (features)
│   └── [module-name]/
│       ├── domain/             # Entidades e regras de negocio
│       │   ├── entities/
│       │   └── value-objects/
│       ├── repositories/       # Interfaces de repositorios (usam Service DTOs)
│       ├── services/           # Servicos de aplicacao
│       │   ├── dto/            # DTOs de entrada/saida do servico
│       │   └── interfaces/     # Interfaces dos servicos
│       └── infra/              # Implementacoes de infraestrutura
│           ├── database/       # Repositorios e DTOs de banco
│           │   ├── dto/        # DTOs especificos do banco
│           │   ├── repositories/ # Implementacoes dos repositorios
│           │   └── factories/  # Conversao Service DTO -> Database DTO
│           └── http/           # Controllers, rotas, validacoes
│               ├── controllers/
│               ├── routes/
│               ├── validations/
│               ├── dto/        # Request DTOs (entrada HTTP)
│               └── presenters/ # Formatacao de respostas HTTP
├── shared/                     # Codigo compartilhado
│   ├── adapters/               # Interfaces de adaptadores externos
│   │   └── request/
│   ├── container/              # Injecao de dependencias (tsyringe)
│   ├── enums/                  # Enumeracoes globais
│   ├── exceptions/             # Exceptions HTTP customizadas
│   ├── utils/                  # Utilitarios
│   └── infra/                  # Infraestrutura compartilhada
│       ├── http/               # Server, middlewares, controllers base
│       │   ├── controllers/
│       │   ├── middlewares/
│       │   ├── presenters/
│       │   ├── routes/
│       │   └── services/
│       └── request/            # Implementacao de clients HTTP
└── types/                      # Definicoes de tipos TypeScript
```

## Fluxo de DTOs

### Visao Geral

```
┌──────────┐    ┌────────────┐    ┌────────────┐    ┌─────────────┐    ┌────────────┐
│  HTTP    │    │  Request   │    │  Service   │    │  Database   │    │            │
│ Request  │───>│    DTO     │───>│    DTO     │───>│    DTO      │───>│  Database  │
└──────────┘    └────────────┘    └────────────┘    └─────────────┘    └────────────┘
                     │                  │                  │
                     │                  │                  │
                Controller          Service           Repository
                     │                  │            (via Factory)
                     │                  │
                     ▼                  ▼
┌──────────┐    ┌────────────┐    ┌────────────┐    ┌─────────────┐    ┌────────────┐
│  HTTP    │    │            │    │  Service   │    │             │    │            │
│ Response │<───│  Presenter │<───│DTO/Entity  │<───│   Entity    │<───│  Database  │
└──────────┘    └────────────┘    └────────────┘    └─────────────┘    └────────────┘
```

### Tipos de DTOs

| Tipo | Localizacao | Responsabilidade | Exemplo |
|------|-------------|------------------|---------|
| **Request DTO** | `infra/http/dto/` | Validacao de entrada HTTP | `CreateUserRequestDTO` |
| **Service DTO** | `services/dto/` | Contrato do servico | `CreateUserDTO` |
| **Database DTO** | `infra/database/dto/` | Mapeamento para banco | `CreateUserDatabaseDTO` |
| **Presenter** | `infra/http/presenters/` | Formatacao de resposta | `UserPresenter` |

### Convencoes de Nomenclatura de DTOs

```
[Action][Entity][Layer]DTO.ts

Exemplos:
- CreateUserRequestDTO.ts   (HTTP layer - entrada)
- CreateUserDTO.ts          (Service layer)
- CreateUserDatabaseDTO.ts  (Database layer)
- UpdateUserRequestDTO.ts   (HTTP layer - entrada)
- UpdateUserDTO.ts          (Service layer)
- UpdateUserDatabaseDTO.ts  (Database layer)
```

## Padroes de Codigo

### 1. Controllers

- Devem extender `BaseController`
- Usar decorators `@injectable()` e `@inject()`
- Delegar logica de negocio para Services
- Usar Presenters para formatar respostas
- NUNCA importar de `infra/database/`

```typescript
import { Request, Response } from 'express';
import { injectable, inject } from 'tsyringe';
import { BaseController } from '@shared/infra/http/controllers/BaseController';
import { UserServiceInterface } from '@modules/user/services/interfaces/UserServiceInterface';
import { toUserPresenter, toUserListPresenter } from '../presenters/UserPresenter';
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

  async create(request: Request, response: Response): Promise<Response> {
    try {
      const { name, surname, email, password } = request.body;
      const user = await this.userService.create({ name, surname, email, password });
      return this.sendSuccess(
        response,
        { success: true, data: toUserPresenter(user) },
        HttpStatus.CREATED,
      );
    } catch (error) {
      return this.handleError(error, response, 'UserController.create');
    }
  }
}
```

### 2. Services

- Usar decorator `@injectable()`
- Implementar interfaces definidas em `services/interfaces/`
- Conter a logica de negocio
- Receber e retornar **Service DTOs**
- Injetar repositorios via construtor (apenas interfaces)
- NUNCA importar de `infra/database/`

```typescript
import { injectable, inject } from 'tsyringe';
import { User } from '@modules/user/domain/entities/User';
import { UserRepositoryInterface } from '@modules/user/repositories/UserRepositoryInterface';
import { CreateUserDTO } from '@modules/user/services/dto/CreateUserDTO';
import { UpdateUserDTO } from '@modules/user/services/dto/UpdateUserDTO';
import { UserServiceInterface } from './interfaces/UserServiceInterface';
import { NotFoundException, ConflictException } from '@shared/exceptions/HttpException';

@injectable()
export class UserService implements UserServiceInterface {
  constructor(
    @inject('UserRepository')
    private userRepository: UserRepositoryInterface,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async create(data: CreateUserDTO): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ConflictException(null, 'Email ja esta em uso');
    }
    // Service passa Service DTO direto para o repository
    // A conversao para Database DTO acontece dentro do repository
    return this.userRepository.create(data);
  }

  async update(id: string, data: UpdateUserDTO): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(null, 'Usuario nao encontrado');
    }
    // Service passa Service DTO direto para o repository
    const updatedUser = await this.userRepository.update(id, data);
    if (!updatedUser) {
      throw new NotFoundException(null, 'Usuario nao encontrado');
    }
    return updatedUser;
  }
}
```

### 3. Service Interfaces

- Definir em `services/interfaces/`
- Usar **Service DTOs** como parametros
- NUNCA importar de `infra/`

```typescript
import { User } from '@modules/user/domain/entities/User';
import { CreateUserDTO } from '@modules/user/services/dto/CreateUserDTO';
import { UpdateUserDTO } from '@modules/user/services/dto/UpdateUserDTO';

export interface UserServiceInterface {
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User>;
  create(data: CreateUserDTO): Promise<User>;
  update(id: string, data: UpdateUserDTO): Promise<User>;
  delete(id: string): Promise<void>;
}
```

### 4. Repository Interfaces

- Definir em `repositories/`
- Usar **Service DTOs** como parametros (NAO Database DTOs)
- NUNCA importar de `infra/database/`

```typescript
import { User } from '../domain/entities/User';
import { CreateUserDTO } from '../services/dto/CreateUserDTO';
import { UpdateUserDTO } from '../services/dto/UpdateUserDTO';

// CORRETO: Interface usa Service DTOs
export interface UserRepositoryInterface {
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserDTO): Promise<User>;
  update(id: string, data: UpdateUserDTO): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}

// ERRADO: Interface usando Database DTOs viola DIP
// export interface UserRepositoryInterface {
//   create(data: CreateUserDatabaseDTO): Promise<User>; // ERRADO!
// }
```

### 5. Repository Implementations

- Implementar em `infra/database/repositories/`
- Receber **Service DTOs** (conforme interface)
- Usar **Factory** para converter para Database DTOs internamente
- Usar decorator `@injectable()`

```typescript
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

  async create(data: CreateUserDTO): Promise<User> {
    // Conversao de Service DTO para Database DTO acontece AQUI
    const databaseDTO = UserFactory.toCreateDatabaseDTO(data);
    const user = this.repository.create(databaseDTO);
    return this.repository.save(user);
  }

  async update(id: string, data: UpdateUserDTO): Promise<User | null> {
    const user = await this.findById(id);
    if (!user) {
      return null;
    }
    // Conversao de Service DTO para Database DTO acontece AQUI
    const databaseDTO = UserFactory.toUpdateDatabaseDTO(data);
    Object.assign(user, databaseDTO);
    return this.repository.save(user);
  }
}
```

### 6. Factories

- Localizar em `infra/database/factories/`
- Responsavel por converter **Service DTOs** para **Database DTOs**
- Metodos estaticos para conversao

```typescript
import { CreateUserDTO } from '@modules/user/services/dto/CreateUserDTO';
import { UpdateUserDTO } from '@modules/user/services/dto/UpdateUserDTO';
import { CreateUserDatabaseDTO } from '@modules/user/infra/database/dto/CreateUserDatabaseDTO';
import { UpdateUserDatabaseDTO } from '@modules/user/infra/database/dto/UpdateUserDatabaseDTO';

export class UserFactory {
  static toCreateDatabaseDTO(serviceDTO: CreateUserDTO): CreateUserDatabaseDTO {
    return {
      name: serviceDTO.name,
      surname: serviceDTO.surname,
      email: serviceDTO.email,
      password: serviceDTO.password,
    };
  }

  static toUpdateDatabaseDTO(serviceDTO: UpdateUserDTO): UpdateUserDatabaseDTO {
    const databaseDTO: UpdateUserDatabaseDTO = {};

    if (serviceDTO.name !== undefined) {
      databaseDTO.name = serviceDTO.name;
    }
    if (serviceDTO.surname !== undefined) {
      databaseDTO.surname = serviceDTO.surname;
    }
    if (serviceDTO.email !== undefined) {
      databaseDTO.email = serviceDTO.email;
    }
    if (serviceDTO.password !== undefined) {
      databaseDTO.password = serviceDTO.password;
    }

    return databaseDTO;
  }
}
```

### 7. Presenters

- Localizar em `infra/http/presenters/`
- Definir interface e funcao de conversao
- Converter entidades/DTOs para formato de resposta HTTP
- Pode importar de `services/dto/` e `domain/entities/`

```typescript
import { User } from '@modules/user/domain/entities/User';

export interface UserPresenter {
  id: string;
  name: string;
  surname: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export function toUserPresenter(user: User): UserPresenter {
  return {
    id: user.id,
    name: user.name,
    surname: user.surname,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

export function toUserListPresenter(users: User[]): UserPresenter[] {
  return users.map(toUserPresenter);
}
```

### 8. Service DTOs

- Localizar em `services/dto/`
- Representam o contrato do servico
- Independentes de HTTP e Database

```typescript
// services/dto/CreateUserDTO.ts
export interface CreateUserDTO {
  name: string;
  surname: string;
  email: string;
  password: string;
}

// services/dto/UpdateUserDTO.ts
export interface UpdateUserDTO {
  name?: string;
  surname?: string;
  email?: string;
  password?: string;
}

// services/dto/index.ts
export * from './CreateUserDTO';
export * from './UpdateUserDTO';
```

### 9. Validacoes

- Usar Zod para validacao de schemas
- Middleware `validateRequest` para validar requests
- Localizar em `infra/http/validations/`

```typescript
import { z } from 'zod';

export const createUserValidation = z.object({
  name: z.string().min(1, 'Nome e obrigatorio'),
  surname: z.string().min(1, 'Sobrenome e obrigatorio'),
  email: z.string().email('Email invalido'),
  password: z.string().min(6, 'Senha deve ter no minimo 6 caracteres'),
});
```

### 10. Rotas

```typescript
import { Router } from 'express';
import { container } from 'tsyringe';
import { UserController } from '../controllers/UserController';
import { validateRequest } from '@shared/infra/http/middlewares/ValidationMiddleware';
import { createUserValidation } from '../validations/createUserValidation';
import { authMiddleware } from '@shared/infra/http/middlewares/AuthMiddleware';

const routes = Router();
const controller = container.resolve(UserController);

routes.post(
  '/users',
  validateRequest(createUserValidation, 'body'),
  (req, res) => controller.create(req, res),
);

routes.get('/users', authMiddleware, (req, res) => controller.list(req, res));

export { routes as userRoutes };
```

### 11. Exceptions

Usar exceptions customizadas para erros HTTP:

| Exception | Status Code |
|-----------|-------------|
| `BadRequestException` | 400 |
| `UnauthorizedException` | 401 |
| `ForbiddenException` | 403 |
| `NotFoundException` | 404 |
| `ConflictException` | 409 |
| `ValidationException` | 422 |
| `InternalServerErrorException` | 500 |

```typescript
import { NotFoundException, ConflictException } from '@shared/exceptions/HttpException';

if (!entity) {
  throw new NotFoundException(null, 'Entidade nao encontrada');
}

if (existingEntity) {
  throw new ConflictException(null, 'Registro ja existe');
}
```

### 12. Container de Dependencias

Registrar dependencias em `src/shared/container/index.ts`:

```typescript
import { container } from 'tsyringe';

// User Module
import { UserRepository } from '@modules/user/infra/database/repositories/UserRepository';
import { UserRepositoryInterface } from '@modules/user/repositories/UserRepositoryInterface';
import { UserService } from '@modules/user/services/UserService';
import { UserServiceInterface } from '@modules/user/services/interfaces/UserServiceInterface';

// Auth Module
import { AuthService } from '@modules/auth/services/AuthService';
import { AuthServiceInterface } from '@modules/auth/services/interfaces/AuthServiceInterface';

// Repositories
container.registerSingleton<UserRepositoryInterface>('UserRepository', UserRepository);

// Services
container.registerSingleton<UserServiceInterface>('UserService', UserService);
container.registerSingleton<AuthServiceInterface>('AuthService', AuthService);
```

## Padroes de Nomenclatura

### Arquivos

| Tipo | Padrao | Exemplo |
|------|--------|---------|
| Controllers | `[Entity]Controller.ts` | `UserController.ts` |
| Services | `[Entity]Service.ts` | `UserService.ts` |
| Service Interfaces | `[Entity]ServiceInterface.ts` | `UserServiceInterface.ts` |
| Repositories | `[Entity]Repository.ts` | `UserRepository.ts` |
| Repository Interfaces | `[Entity]RepositoryInterface.ts` | `UserRepositoryInterface.ts` |
| Presenters | `[Entity]Presenter.ts` | `UserPresenter.ts` |
| Factories | `[Entity]Factory.ts` | `UserFactory.ts` |
| Validations | `[action][Entity]Validation.ts` | `createUserValidation.ts` |
| Routes | `[entity].routes.ts` | `user.routes.ts` |
| Request DTOs | `[Action][Entity]RequestDTO.ts` | `CreateUserRequestDTO.ts` |
| Service DTOs | `[Action][Entity]DTO.ts` | `CreateUserDTO.ts` |
| Database DTOs | `[Action][Entity]DatabaseDTO.ts` | `CreateUserDatabaseDTO.ts` |

### Classes e Interfaces

- PascalCase para classes e interfaces
- Sufixo `Interface` para interfaces
- Sufixo `DTO` para Data Transfer Objects

### Variaveis e Funcoes

- camelCase para variaveis e funcoes
- Prefixo `_` para parametros nao utilizados
- Prefixo `to` para funcoes de conversao em Presenters

## Checklist de Conformidade

Use este checklist ao criar novos modulos:

- [ ] Service Interface usa Service DTOs (nao Database DTOs)
- [ ] Repository Interface usa Service DTOs (nao Database DTOs)
- [ ] Service NAO importa de `infra/database/`
- [ ] Controller NAO importa de `infra/database/`
- [ ] Repository implementa conversao via Factory
- [ ] Factory converte Service DTO -> Database DTO
- [ ] Presenter formata resposta HTTP
- [ ] Validacoes usam Zod
- [ ] Dependencias registradas no container
- [ ] Rotas configuradas com middlewares apropriados

## Configuracoes

### TypeScript

Path aliases configurados:

- `@modules/*` -> `src/modules/*`
- `@shared/*` -> `src/shared/*`
- `@types/*` -> `src/types/*`

### ESLint

- Configurado com Prettier
- TypeScript ESLint
- Regras de import

### Docker

- `Dockerfile` - desenvolvimento
- `Dockerfile.prod` - producao
- `docker-compose.yml` - orquestracao local
- `entrypoint.sh` - script de entrada

## Testes

- Jest configurado com ts-jest
- Arquivos de teste em `__tests__/`
- Nomenclatura: `*.test.ts` ou `*.spec.ts`

## Documentacao da API (Swagger)

Swagger configurado em `src/shared/infra/http/swagger/swagger.ts` usando definicao programatica (sem annotations nos controllers).

- UI: `/api-docs`
- JSON: `/api-docs.json`

## Scripts NPM

| Comando | Descricao |
|---------|-----------|
| `npm run dev` | Desenvolvimento com hot reload |
| `npm run build` | Compilacao para producao |
| `npm start` | Execucao em producao |
| `npm test` | Execucao de testes |
| `npm run lint` | Verificacao de lint |
| `npm run lint:fix` | Correcao automatica de lint |
