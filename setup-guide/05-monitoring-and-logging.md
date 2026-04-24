# 05 - Monitoring & Logging

As a Capstone project, real-time visibility into the system's health is a grading requirement.

## 1. The Stack
- **Prometheus**: Scrapes metrics from Nest.js (via `@willsoto/nestjs-prometheus`) and FastAPI.
- **Loki**: Centralized log aggregation from Docker containers.
- **Grafana**: The visualization layer for metrics and logs.
- **PostHog**: Integrated into the Frontend for user behavior analytics.

## 2. Access & Security
**Recommendation**: Monitoring services are sensitive.
- **Exposure**: Accessible under `monitor.timetable.domain.com`.
- **Security**: Protected by Traefik's `ForwardAuth` middleware or simple `BasicAuth`.
- **Reasoning**: This allows the team to demo system metrics to examiners safely.

## 3. Implementation (`/infra/monitoring/`)
The configuration for Prometheus scrape jobs and Grafana dashboards is stored in the repository.

```bash
docker compose -f /infra/compose/docker-compose.monitoring.yml up -d
```

## 4. Key Metrics to Watch
- **Solver Latency**: Time taken by OR-Tools to solve a schedule constraints.
- **Queue Depth**: Number of pending PDF parsing jobs in BullMQ.
- **Cache Hit Rate**: Percentage of schedules served from Redis cache vs. computed by the Solver.
