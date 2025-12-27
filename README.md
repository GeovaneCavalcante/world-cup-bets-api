# World Cup Bets API

API para gerenciamento de boloes de copa do mundo.

## Tecnologias

- Node.js 20.x
- TypeScript 5.x
- Express.js 4.x
- Tsyringe (Injecao de Dependencias)
- Zod (Validacao)
- Jest (Testes)
- Docker

## Pre-requisitos

- Node.js 20.16.0 ou superior
- npm 10.x ou superior
- Docker (opcional)

## Instalacao

```bash
# Clonar o repositorio
git clone <repository-url>
cd world-cup-bets-api

# Instalar dependencias
npm install

# Copiar arquivo de ambiente
cp .env.example .env
```

## Desenvolvimento

```bash
# Iniciar em modo desenvolvimento (hot reload)
npm run dev

# Verificar lint
npm run lint

# Corrigir lint automaticamente
npm run lint:fix

# Executar testes
npm test

# Executar testes em modo watch
npm run test:watch
```

## Producao

```bash
# Build do projeto
npm run build

# Iniciar servidor
npm start
```

## Docker

### Desenvolvimento

```bash
# Subir containers
docker-compose up

# Subir em background
docker-compose up -d

# Parar containers
docker-compose down
```

### Producao

```bash
# Build da imagem
docker build -f Dockerfile.prod -t world-cup-bets-api:latest .

# Executar container
docker run -p 8080:8080 -e NODE_ENV=production world-cup-bets-api:latest
```

## Endpoints

### Health Check

- `GET /healthcheck` - Health check completo com metricas da aplicacao
- `GET /healthcheck/live` - Liveness probe (verificacao rapida)

## Estrutura do Projeto

```
src/
├── modules/          # Modulos de dominio
├── shared/           # Codigo compartilhado
│   ├── container/    # Injecao de dependencias
│   ├── enums/        # Enumeracoes
│   ├── exceptions/   # Exceptions HTTP
│   ├── utils/        # Utilitarios
│   └── infra/        # Infraestrutura
│       └── http/     # Server, middlewares, controllers
└── types/            # Definicoes TypeScript
```

## Documentacao

- [Arquitetura e Padroes](./docs/ARCHITECTURE.md)

## Scripts

| Script | Descricao |
|--------|-----------|
| `npm run dev` | Inicia em modo desenvolvimento |
| `npm run build` | Compila o projeto |
| `npm start` | Inicia em modo producao |
| `npm test` | Executa testes |
| `npm run lint` | Verifica lint |
| `npm run lint:fix` | Corrige lint |

## Variaveis de Ambiente

| Variavel | Descricao | Padrao |
|----------|-----------|--------|
| `NODE_ENV` | Ambiente de execucao | `development` |
| `APP_PORT` | Porta da aplicacao | `8080` |
| `LOG_LEVEL` | Nivel de log | `debug` |
