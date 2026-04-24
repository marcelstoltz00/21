1. The Core (The Engine)
The Core is the brain of the operation, agnostic of where data comes from, focusing entirely on processing and optimization.

Backend Framework: Nest.js with Drizzle ORM & Postgres.
Optimization Engine: * FastAPI Service: Acts as a bridge to Python-based logic.
Python Microservice: Leverages Google OR-Tools (CP-SAT) for solving complex constraint satisfaction problems (e.g., timetable generation).
Auth & Sessions: * Better Auth: Plugin-based framework handling OAuth and Password Resets.
Redis: Manages session state and high-speed optimizations.
Core Functionality: * Processes Lectures, Locations, and Times.
Handles user preferences (Morning bias, minimal gaps, etc.).
Outputs: Syncs to Google Calendar API and generates .ics files.
Optimisations: * Solution Caching: Pre-solved schedules (e.g., UP Computer Science) are served instantly via cache to bypass expensive computation.

2. Adapters & Pipelines (Data Ingestion)
Adapters translate university-specific data into the standard format required by the Core.
Frontend Adapters
Stack: Next.js, Shadcn UI, Tailwind CSS.
Default Frontend: Supports manual schedule creation and triggers the PDF pipeline.
Custom Frontends: White-label capabilities with variable color schemes and branding.
Data Parsers
PDF Pipeline: * Parent: Uses PDFPlumber, FastAPI, Minio S3 for storage, and BullMQ/Redis for task queuing.
Child: University-specific implementations to handle unique PDF layouts.
API Pipeline: * Parent: Nest.js base template.
Child: Specific implementations for university-specific Mock or Live APIs.

Server & Infrastructure
Gateway: Traefik manages SSL (Let's Encrypt), CORS, and Domain routing.
Deployment Strategy: Supports Blue-Green Deployment via container duplication.
Monitoring: Prometheus for metrics and Grafana for visual health dashboards.
Hardening: SSH port remapping, certificate-only auth, and automated ban lists.

CI/CD & Deployment
Testing: Vitest (Unit/Integration) and Playwright (E2E).
Automation: Husky handles pre-commit hooks (Linting/Formatting).
ACT as local cicd runner 
ADDITIONS: POSTHOG + LOKI + 
GitHub Actions: * Runs tests using PGLite and Vitest.
Builds Docker images and pushes to DockerHub->free for public images.
Continuous Deployment: Watchtower automatically pulls and redeploys updated containers->poll registry continuously
simple blue green deployment