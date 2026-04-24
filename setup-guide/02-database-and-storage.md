# 02 - Database & Storage

The system relies on three persistent data layers. We manage these using a dedicated Docker Compose file to ensure they can be restarted or backed up independently of the application logic.

## 1. Configuration (`/infra/compose/docker-compose.db.yml`)
The following services should be defined in the repository:

- **PostgreSQL**: Primary relational data for users, schedules, and university entities.
- **Redis**: Multi-purpose instance for:
  - Better Auth session storage.
  - Solution caching (caching pre-solved schedules).
  - BullMQ job queuing for the PDF parsing pipeline.
- **MinIO**: S3-compatible storage for uploaded PDF files and generated `.ics` exports.

## 2. Deployment (Test First)
Before deploying and linking the application, write integration tests that verify database connectivity and expected operations. These should fail until the data layer is up.

Run the data layer:
```bash
docker compose -f /infra/compose/docker-compose.db.yml up -d
```

## 3. Persistence
All data is persisted in Docker Volumes to survive container restarts:
- `postgres_data` -> `/var/lib/postgresql/data`
- `redis_data` -> `/data`
- `minio_data` -> `/data`

## 4. Local Development Parity
For local CI and development, we use **PGLite** (as specified in `req.md`) for lightweight testing, but production **must** use this containerized Postgres setup to handle the volume of scheduling data.

## 5. Security (Database)
- Databases are **not** exposed to the public internet.
- They reside on a private Docker network (e.g., `back-tier`).
- Access is only permitted for the Nest.js backend and the PDF Parser child workers.
