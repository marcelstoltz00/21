# 03 - Core Services

This guide covers the deployment of the application layer. These services are the "Core" and "Adapters" mentioned in `req.md`.

## 1. Service Overview

### Nest.js Backend (The Core)
- **Role**: API Gateway, TypeORM management, Auth (Better Auth).
- **Repo Location**: `/apps/backend`
- **Docker Image**: `dockerhub_user/21-app:backend-latest`

### FastAPI Solver (The Optimizer)
- **Role**: Python-based microservice leveraging Google OR-Tools (CP-SAT).
- **Repo Location**: `/apps/solver`
- **Docker Image**: `dockerhub_user/21-app:solver-latest`

### PDF Pipeline (The Adapter)
- **Parent**: Core logic for queuing via BullMQ.
- **Child**: University-specific implementations.
- **Docker Image**: `dockerhub_user/21-app:pdf-parser-latest`

### Next.js Frontend
- **Role**: Presentational layer, manual scheduling UI.
- **Repo Location**: `/apps/frontend`
- **Docker Image**: `dockerhub_user/21-app:frontend-latest`

## 2. Deployment Strategy (`/infra/compose/docker-compose.app.yml`)
Services are deployed using Docker Compose, linking to the internal `back-tier` network for DB access and the `front-tier` network for Traefik exposure.

```bash
docker compose -f /infra/compose/docker-compose.app.yml up -d
```

## 3. Scaling & Optimization
- **Solution Caching**: The Backend checks Redis for existing solutions before calling the FastAPI Solver.
- **Microservice Isolation**: The Solver is decoupled to prevent heavy CP-SAT computations from blocking the main API event loop.
- **S3 Integration**: Both the Backend and PDF Pipeline connect to the MinIO service defined in the [Database Guide](02-database-and-storage.md).
