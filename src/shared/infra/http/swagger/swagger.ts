import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const swaggerDefinition: swaggerJSDoc.OAS3Definition = {
  openapi: '3.0.3',
  info: {
    title: 'World Cup Bets API',
    version: '1.0.0',
    description: 'API para gerenciamento de boloes de apostas da Copa do Mundo',
    contact: {
      name: 'API Support',
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor de desenvolvimento',
    },
  ],
  tags: [
    {
      name: 'Health',
      description: 'Endpoints de verificacao de saude da aplicacao',
    },
    {
      name: 'Auth',
      description: 'Endpoints de autenticacao',
    },
    {
      name: 'Users',
      description: 'Endpoints de gerenciamento de usuarios',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Token JWT de autenticacao',
      },
    },
    schemas: {
      // Error Schemas
      ErrorResponse: {
        type: 'object',
        properties: {
          statusCode: {
            type: 'integer',
            example: 400,
          },
          error: {
            type: 'string',
            example: 'Bad Request',
          },
          message: {
            type: 'string',
            example: 'Erro de validacao',
          },
        },
      },
      ValidationError: {
        type: 'object',
        properties: {
          statusCode: {
            type: 'integer',
            example: 422,
          },
          error: {
            type: 'string',
            example: 'Unprocessable Entity',
          },
          message: {
            type: 'string',
            example: 'Erro de validacao',
          },
          errors: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                field: {
                  type: 'string',
                  example: 'email',
                },
                message: {
                  type: 'string',
                  example: 'Email invalido',
                },
              },
            },
          },
        },
      },

      // Health Check Schemas
      HealthCheckResponse: {
        type: 'object',
        properties: {
          status: {
            type: 'string',
            enum: ['healthy', 'unhealthy'],
            example: 'healthy',
          },
          message: {
            type: 'string',
            example: 'Application is healthy',
          },
          timestamp: {
            type: 'string',
            format: 'date-time',
            example: '2024-01-01T12:00:00.000Z',
          },
          checks: {
            type: 'object',
            properties: {
              application: {
                type: 'object',
                properties: {
                  status: {
                    type: 'string',
                    example: 'healthy',
                  },
                  uptime: {
                    type: 'number',
                    example: 12345.67,
                  },
                  memory: {
                    type: 'object',
                    properties: {
                      used: {
                        type: 'number',
                        example: 50,
                      },
                      total: {
                        type: 'number',
                        example: 100,
                      },
                      percentage: {
                        type: 'number',
                        example: 50,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      QuickCheckResponse: {
        type: 'object',
        properties: {
          status: {
            type: 'string',
            enum: ['ok', 'error'],
            example: 'ok',
          },
          timestamp: {
            type: 'string',
            format: 'date-time',
            example: '2024-01-01T12:00:00.000Z',
          },
        },
      },

      // Auth Schemas
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: {
            type: 'string',
            format: 'email',
            example: 'usuario@example.com',
          },
          password: {
            type: 'string',
            minLength: 6,
            example: 'senha123',
          },
        },
      },
      RefreshTokenRequest: {
        type: 'object',
        required: ['refreshToken'],
        properties: {
          refreshToken: {
            type: 'string',
            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          },
        },
      },
      AuthTokens: {
        type: 'object',
        properties: {
          accessToken: {
            type: 'string',
            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          },
          refreshToken: {
            type: 'string',
            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          },
        },
      },
      AuthUser: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
            example: '550e8400-e29b-41d4-a716-446655440000',
          },
          firstName: {
            type: 'string',
            example: 'Joao',
          },
          lastName: {
            type: 'string',
            example: 'Silva',
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'joao.silva@example.com',
          },
        },
      },
      LoginResponse: {
        type: 'object',
        properties: {
          user: {
            $ref: '#/components/schemas/AuthUser',
          },
          tokens: {
            $ref: '#/components/schemas/AuthTokens',
          },
        },
      },
      RefreshTokenResponse: {
        $ref: '#/components/schemas/AuthTokens',
      },
      LogoutResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'Logout realizado com sucesso',
          },
        },
      },

      // User Schemas
      CreateUserRequest: {
        type: 'object',
        required: ['firstName', 'lastName', 'email', 'password'],
        properties: {
          firstName: {
            type: 'string',
            minLength: 1,
            maxLength: 100,
            example: 'Joao',
          },
          lastName: {
            type: 'string',
            minLength: 1,
            maxLength: 100,
            example: 'Silva',
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'joao.silva@example.com',
          },
          password: {
            type: 'string',
            minLength: 6,
            example: 'senha123',
          },
        },
      },
      UpdateUserRequest: {
        type: 'object',
        properties: {
          firstName: {
            type: 'string',
            minLength: 1,
            maxLength: 100,
            example: 'Joao',
          },
          lastName: {
            type: 'string',
            minLength: 1,
            maxLength: 100,
            example: 'Silva',
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'joao.silva@example.com',
          },
          password: {
            type: 'string',
            minLength: 6,
            example: 'novaSenha123',
          },
        },
      },
      UserResponse: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
            example: '550e8400-e29b-41d4-a716-446655440000',
          },
          firstName: {
            type: 'string',
            example: 'Joao',
          },
          lastName: {
            type: 'string',
            example: 'Silva',
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'joao.silva@example.com',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2024-01-01T12:00:00.000Z',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            example: '2024-01-01T12:00:00.000Z',
          },
        },
      },
      UserListResponse: {
        type: 'array',
        items: {
          $ref: '#/components/schemas/UserResponse',
        },
      },
    },
    responses: {
      UnauthorizedError: {
        description: 'Token de autenticacao ausente ou invalido',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/ErrorResponse',
            },
            example: {
              statusCode: 401,
              error: 'Unauthorized',
              message: 'Token invalido ou expirado',
            },
          },
        },
      },
      NotFoundError: {
        description: 'Recurso nao encontrado',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/ErrorResponse',
            },
            example: {
              statusCode: 404,
              error: 'Not Found',
              message: 'Recurso nao encontrado',
            },
          },
        },
      },
      ConflictError: {
        description: 'Conflito - Recurso ja existe',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/ErrorResponse',
            },
            example: {
              statusCode: 409,
              error: 'Conflict',
              message: 'Email ja esta em uso',
            },
          },
        },
      },
      ValidationError: {
        description: 'Erro de validacao nos dados enviados',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/ValidationError',
            },
          },
        },
      },
      InternalServerError: {
        description: 'Erro interno do servidor',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/ErrorResponse',
            },
            example: {
              statusCode: 500,
              error: 'Internal Server Error',
              message: 'Erro interno do servidor',
            },
          },
        },
      },
    },
  },
  paths: {
    // Health Check Endpoints
    '/healthcheck': {
      get: {
        tags: ['Health'],
        summary: 'Verificacao completa de saude',
        description:
          'Retorna informacoes detalhadas sobre o status da aplicacao, incluindo uptime e uso de memoria',
        operationId: 'healthCheck',
        responses: {
          '200': {
            description: 'Aplicacao saudavel',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/HealthCheckResponse',
                },
              },
            },
          },
          '503': {
            description: 'Aplicacao nao saudavel',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/HealthCheckResponse',
                },
              },
            },
          },
        },
      },
    },
    '/healthcheck/live': {
      get: {
        tags: ['Health'],
        summary: 'Verificacao rapida de disponibilidade',
        description:
          'Endpoint leve para verificar se a aplicacao esta respondendo',
        operationId: 'livenessCheck',
        responses: {
          '200': {
            description: 'Aplicacao disponivel',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/QuickCheckResponse',
                },
              },
            },
          },
        },
      },
    },

    // Auth Endpoints
    '/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Realizar login',
        description:
          'Autentica um usuario com email e senha, retornando tokens JWT',
        operationId: 'login',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/LoginRequest',
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Login realizado com sucesso',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/LoginResponse',
                },
              },
            },
          },
          '401': {
            description: 'Credenciais invalidas',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
                example: {
                  statusCode: 401,
                  error: 'Unauthorized',
                  message: 'Credenciais invalidas',
                },
              },
            },
          },
          '422': {
            $ref: '#/components/responses/ValidationError',
          },
        },
      },
    },
    '/auth/refresh-token': {
      post: {
        tags: ['Auth'],
        summary: 'Renovar tokens',
        description: 'Gera novos tokens de acesso usando o refresh token',
        operationId: 'refreshToken',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/RefreshTokenRequest',
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Tokens renovados com sucesso',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/RefreshTokenResponse',
                },
              },
            },
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError',
          },
          '422': {
            $ref: '#/components/responses/ValidationError',
          },
        },
      },
    },
    '/auth/logout': {
      post: {
        tags: ['Auth'],
        summary: 'Realizar logout',
        description: 'Invalida os tokens do usuario autenticado',
        operationId: 'logout',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Logout realizado com sucesso',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/LogoutResponse',
                },
              },
            },
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError',
          },
        },
      },
    },

    // User Endpoints
    '/users': {
      post: {
        tags: ['Users'],
        summary: 'Criar usuario',
        description: 'Registra um novo usuario no sistema',
        operationId: 'createUser',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateUserRequest',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Usuario criado com sucesso',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/UserResponse',
                },
              },
            },
          },
          '409': {
            $ref: '#/components/responses/ConflictError',
          },
          '422': {
            $ref: '#/components/responses/ValidationError',
          },
        },
      },
      get: {
        tags: ['Users'],
        summary: 'Listar usuarios',
        description: 'Retorna a lista de todos os usuarios cadastrados',
        operationId: 'listUsers',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lista de usuarios',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/UserListResponse',
                },
              },
            },
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError',
          },
        },
      },
    },
    '/users/me': {
      get: {
        tags: ['Users'],
        summary: 'Obter perfil do usuario autenticado',
        description: 'Retorna os dados do usuario autenticado',
        operationId: 'getMe',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Dados do usuario',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/UserResponse',
                },
              },
            },
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError',
          },
          '404': {
            $ref: '#/components/responses/NotFoundError',
          },
        },
      },
      put: {
        tags: ['Users'],
        summary: 'Atualizar perfil do usuario autenticado',
        description: 'Atualiza os dados do usuario autenticado',
        operationId: 'updateMe',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/UpdateUserRequest',
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Usuario atualizado com sucesso',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/UserResponse',
                },
              },
            },
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError',
          },
          '404': {
            $ref: '#/components/responses/NotFoundError',
          },
          '409': {
            $ref: '#/components/responses/ConflictError',
          },
          '422': {
            $ref: '#/components/responses/ValidationError',
          },
        },
      },
      delete: {
        tags: ['Users'],
        summary: 'Deletar conta do usuario autenticado',
        description: 'Remove a conta do usuario autenticado do sistema',
        operationId: 'deleteMe',
        security: [{ bearerAuth: [] }],
        responses: {
          '204': {
            description: 'Usuario deletado com sucesso',
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError',
          },
          '404': {
            $ref: '#/components/responses/NotFoundError',
          },
        },
      },
    },
    '/users/{id}': {
      get: {
        tags: ['Users'],
        summary: 'Obter usuario por ID',
        description: 'Retorna os dados de um usuario especifico',
        operationId: 'getUserById',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID do usuario (UUID)',
            schema: {
              type: 'string',
              format: 'uuid',
            },
          },
        ],
        responses: {
          '200': {
            description: 'Dados do usuario',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/UserResponse',
                },
              },
            },
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError',
          },
          '404': {
            $ref: '#/components/responses/NotFoundError',
          },
        },
      },
      delete: {
        tags: ['Users'],
        summary: 'Deletar usuario por ID',
        description: 'Remove um usuario especifico do sistema',
        operationId: 'deleteUserById',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID do usuario (UUID)',
            schema: {
              type: 'string',
              format: 'uuid',
            },
          },
        ],
        responses: {
          '204': {
            description: 'Usuario deletado com sucesso',
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError',
          },
          '404': {
            $ref: '#/components/responses/NotFoundError',
          },
        },
      },
    },
  },
};

const swaggerSpec = swaggerJSDoc({
  definition: swaggerDefinition,
  apis: [], // No annotations needed, using programmatic definition
});

export function setupSwagger(app: Express): void {
  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: 'World Cup Bets API - Documentacao',
    }),
  );

  // Endpoint para obter o JSON da especificacao
  app.get('/api-docs.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });
}

export { swaggerSpec };
