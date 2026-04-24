# 03 - Core Services

This guide covers the deployment of the application layer. These services represent the "Core" and "Adapters" and contain our actual business logic.

## 1. Service Overview

### Nest.js Backend (The Core)
- **Role**: API Gateway, Drizzle ORM management, Auth (Better Auth).
- **Docker Image**: `dockerhub_user/21-app:backend-latest`
- *Reasoning*: Nest.js provides a strictly enforced, highly modular architecture out of the box using TypeScript. This prevents standard messy "express.js" style spaghetti code, making team collaboration and testing (dependency injection) significantly easier.

### FastAPI Solver (The Optimizer)
- **Role**: Python-based microservice leveraging Google OR-Tools (CP-SAT).
- **Docker Image**: `dockerhub_user/21-app:solver-latest`
- *Reasoning*: Python is the undisputed king of optimization and data science libraries. Instead of trying to force a math-heavy library into Node.js, we decouple the heavy lifting into a lightweight Python API. 

### PDF Pipeline (The Adapter)
- **Role**: Queue worker for parsing different university PDFs.
- **Docker Image**: `dockerhub_user/21-app:pdf-parser-latest`
- *Reasoning*: Parsing PDFs is slow and can crash or hang. If Node.js hangs, the API goes down for everyone. By pushing this to a BullMQ worker process, the main API stays incredibly fast, and jobs are handled in the background safely.

### Next.js Frontend
- **Role**: Presentational layer, manual scheduling UI.
- **Docker Image**: `dockerhub_user/21-app:frontend-latest`
- *Reasoning*: Next.js provides Server-Side Rendering (SSR) which means faster page loads and better SEO. It strictly separates UI presentational logic from our backend core.

## 2. Deployment Strategy (`/infra/compose/docker-compose.app.yml`)
Services are deployed using Docker Compose. They link to our previously created `back-tier` network to talk to Postgres/Redis, and the `front-tier` network where Traefik lives.

*(Reasoning: Network segmentation. Frontend services can't talk to Postgres directly. Backend Core can't be reached by the internet directly. Everything routes strictly where it's supposed to.)*

```bash
docker compose -f /infra/compose/docker-compose.app.yml up -d
```

## 3. Scaling & Optimization Concepts
- **Solution Caching**: The Backend checks Redis for existing solutions before calling the FastAPI Solver. *(Why? OR-Tools might take 30 seconds to run. If someone requests the exact same parameters, Redis returns it in 0.01 seconds.)*
- **Microservice Isolation**: Heavy compute is isolated. *(Why? Node.js is single-threaded. CPU-heavy tasks block it. Offloading them to isolated containers keeps Node.js responsive to standard web requests).*
- **S3 Integration**: Connects to MinIO. *(Why? To keep the containers stateless. If a container crashes, the saved PDF lives on safely on MinIO).*
