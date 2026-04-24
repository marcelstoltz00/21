# 05 - Monitoring & Logging

As a Capstone project, real-time visibility into the system's health is a grading requirement. Monitoring lets us see *what* is happening, while logging tells us *why* it's happening.

## 1. The Stack
We use a complete, industry-standard observability stack:
- **Prometheus**: Scrapes numerical metrics from Nest.js (via `@willsoto/nestjs-prometheus`) and FastAPI. 
  - *Reasoning: Prometheus uses a 'pull' model. Instead of our apps shouting metrics out to the network (which can lag when traffic is high), Prometheus quietly reaches in and pulls stats safely without slowing the app down.*
- **Loki**: Centralized log aggregation from Docker containers.
  - *Reasoning: Instead of having to SSH into the server and type `docker logs container_name` manually for every issue, Loki collects all logs in one central database, making it fully searchable.*
- **Grafana**: The visualization layer for metrics and logs.
  - *Reasoning: Grafana natively connects to both Prometheus and Loki. It gives us a singlePane-of-Glass UI to build beautiful, live-updating dashboards that examiners love.*
- **PostHog**: Integrated into the Frontend for user behavior analytics.
  - *Reasoning: While Grafana tracks SERVER health (CPU, Memory), PostHog tracks PRODUCT health (Where do users click? Which features do they ignore?).*

## 2. Access & Security
**Recommendation**: Monitoring services are highly sensitive. They can reveal internal code paths or vulnerability patterns.
- **Exposure**: Accessible under `monitor.timetable.domain.com`.
- **Security**: Protected by Traefik's `ForwardAuth` middleware or simple `BasicAuth`.
- *Reasoning*: This allows the team to easily open a browser during a presentation and demo system metrics to examiners safely without leaking access to the public.

## 3. Implementation (`/infra/monitoring/`)
The configuration for Prometheus scrape jobs and Grafana dashboards is stored in the repository.

```bash
docker compose -f /infra/compose/docker-compose.monitoring.yml up -d
```
*(Reasoning: Keeping monitoring in its own compose file ensures that if we update the monitoring stack, we don't accidentally restart the main applications).*

## 4. Key Metrics to Watch
When setting up Grafana, we specifically map out these behaviors:
- **Solver Latency**: Time taken by OR-Tools to solve schedule constraints.
- **Queue Depth**: Number of pending PDF parsing jobs in BullMQ.
- **Cache Hit Rate**: Percentage of schedules served from Redis cache vs. computed by the Solver.
*(Reasoning: These three metrics represent the critical bottlenecks in a scheduling app. If any of these spike, the system is failing).*
