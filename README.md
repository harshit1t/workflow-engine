# FlowForge — Distributed Workflow Orchestration Engine

FlowForge is a production-grade, distributed workflow orchestration platform built with Node.js, TypeScript, Fastify, and PostgreSQL. It is designed to model and run resilient distributed workflows, inspired by services like Temporal.io and AWS Step Functions.

## Monorepo Architecture

The repository is organized as a monorepo utilizing npm workspaces:

```
flowforge/
├── services/               # Microservices
│   ├── api-service/        # Fastify HTTP server for workflow definition & starting
│   ├── worker-service/     # Distributed execution engine processing Kafka workflow events
│   └── scheduler-service/  # Cron scheduler for triggering workflows
├── packages/               # Shared libraries and packages
│   ├── database/           # Prisma ORM setup, schema definition, & DB clients
│   ├── kafka/              # Reusable Kafka pub/sub client wrappers
│   ├── redis/              # Distributed locking, rate limiting, and cache interfaces
│   ├── logger/             # Pino structured logger configuration
│   └── common/             # Shared TypeScript typings, schemas, and schemas validation (Zod)
└── docker-compose.yml      # Local development container configuration
```

## Tech Stack

- **Core**: Node.js, TypeScript, Fastify
- **Data & Cache**: PostgreSQL, Prisma ORM, Redis (Locking, Caching)
- **Event Streaming**: Apache Kafka
- **Observability**: Prometheus, Grafana, OpenTelemetry, Pino
- **Containerization**: Docker, Docker Compose

## Quick Start

*(Detailed steps will be populated as service phases are executed)*

### Prerequisites
- Node.js (v20+ recommended)
- Docker & Docker Compose
- npm (v10+ recommended)

### Installation

Install all dependencies and link workspaces:
```bash
npm install
```

### Run Infrastructure

Start local PostgreSQL, Redis, Kafka, and Monitoring stacks:
```bash
docker compose up -d
```
