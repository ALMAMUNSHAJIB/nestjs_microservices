
# Advanced Microservices Monorepo (NestJS + MongoDB)

Features:
- pnpm workspace
- auth-service: NestJS, Typegoose, JWT access+refresh tokens, role-based guards, Dockerfile
- product-service: NestJS, Typegoose, validates JWT locally (no RPC)
- docker-compose to run MongoDB and both services
- shared package for DTOs and types

Run:
1. Install pnpm: https://pnpm.io/installation
2. From repo root: `pnpm install`
3. Start infra: `docker-compose up -d`
4. Start services: `pnpm --filter auth-service start:dev` and `pnpm --filter product-service start:dev`
