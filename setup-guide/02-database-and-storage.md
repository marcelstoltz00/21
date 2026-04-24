# 02 - Database & Storage

The system relies on three persistent data layers. We manage these using a dedicated Docker Compose file. 

**Core Concept / Reasoning:** We decouple the database stack from the application stack. Data services rarely change but have critical persistence requirements. Separating them means we can aggressively restart, update, or crash our application containers without turning off the database or corrupting active data connections.

## 1. Configuration (`/infra/compose/docker-compose.db.yml`)
The following services should be defined in the repository:

- **PostgreSQL**: Primary relational data for users, schedules, and university entities.
  - *Why PostgreSQL?* Scheduling involves highly structured data (Teachers, Rooms, Time Blocks) with strict foreign-key relationships. Postgres guarantees ACID compliance and data integrity.
- **Redis**: Multi-purpose in-memory instance for:
  - Better Auth session storage.
  - Solution caching (caching pre-solved schedules).
  - BullMQ job queuing for the PDF parsing pipeline.
  - *Why Redis?* We need extremely fast (<1ms) read/write access for session verification and job state management. A relational DB would bottleneck here.
- **MinIO**: S3-compatible object storage for uploaded PDF files and generated `.ics` exports.
  - *Why MinIO?* Rather than storing files on the local disk (which makes the application stateful and hard to scale), MinIO gives us an AWS-S3-like API locally. This ensures our app remains stateless.

## 2. Deployment (Test First)
Before deploying and linking the application, write integration tests that verify database connectivity and expected operations. These should fail until the data layer is up.

Run the data layer:
```bash
docker compose -f /infra/compose/docker-compose.db.yml up -d
```
*(Passing `-d` runs it in "detached" mode so it survives when you close your terminal)*

## 3. Persistence
All data is persisted in Docker Volumes to survive container restarts:
- `postgres_data` -> `/var/lib/postgresql/data`
- `redis_data` -> `/data`
- `minio_data` -> `/data`
*(Reasoning: Containers are ephemeral; when a container goes down, its internal filesystem is wiped. Docker volumes mount a safe folder from the host OS into the container, ensuring data outlives the container it was created in.)*

## 4. Local Development Parity
For local CI and development, we use **PGLite** (as specified in `req.md`) for lightweight testing. 
*(Reasoning: PGLite spins up instantly in memory, making unit tests incredibly fast without needing a running Docker daemon. However, production **must** use containerized Postgres to handle concurrent connections and mass data safely).*

## 5. Security (Database)
- Databases are **not** exposed to the public internet.
- They reside on a private Docker network (e.g., `back-tier`).
- Access is only permitted for the Nest.js backend and the PDF Parser child workers.
*(Reasoning: The number one cause of database breaches is exposing the database port publicly. By keeping it on a Docker internal network, external attackers simply cannot reach it, no matter how hard they try.)*
