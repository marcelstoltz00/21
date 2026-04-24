Layer / Concern
Technology
Rationale
Frontend (Default)
Next.js, Shadcn, Tailwind CSS
SSR support, component library consistency, rapid UI development
Backend API
NestJS, Drizzle ORM
Modular architecture, TypeScript type safety, high-performance ORM with the best of both worlds
Scheduling Solver
Python, FastAPI, Google OR-Tools (CP-SAT)
CP-SAT is industry-standard for constraint programming; FastAPI for lightweight HTTP service
Database
PostgreSQL
Relational model suits the structured scheduling domain
Session / Cache
Redis
Low-latency key-value store for session tokens and solution caching
Queue (Jobs)
Redis BullMQ
Leverages existing Redis instance; reliable job queue for PDF parsing
Authentication
Better Auth
Plugin-based auth framework supporting OAuth and password flows
Object Storage
MinIO (S3-compatible)
Self-hosted S3 for PDF storage
Reverse Proxy
Traefik
SSL, CORS, domain management, blue-green deployment
CI/CD
GitHub Actions, Docker, DockerHub, Watchtower
Automated build/test/deploy pipeline
Monitoring
Prometheus, Grafana, Loki, PostHog
Metrics, logs, dashboards, and product analytics across server and application flows
Testing (Unit)
Vitest
Fast, Jest-compatible unit testing
Testing (E2E)
Playwright
Industry-standard browser automation
Local Dev DB
PGLite
Lightweight in-memory Postgres for CI and local testing
VPN (Dev DB)
WireGuard
Secure access to the shared development database
Package Manager
pnpm
Performance-optimised Node.js package management
Local CI Runner
act
Run GitHub Actions workflows locally before pushing
Bundler
Vite (Rollup)
Fast development builds
