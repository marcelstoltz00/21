# Setup Guide: Timetable Scheduling System

This folder contains the complete setup and CI/CD documentation for the Timetable Scheduling System. As a Capstone project, all infrastructure is designed to be **visible**, **version-controlled**, and **reproducible**.

## Repository Structure (Infrastructure as Code)

To ensure the project is easily auditable by examiners, we follow a strict separation of concerns within the repository:

- `/.github/workflows/`: Automation pipelines (CI/CD).
- `/infra/`: Deployment configurations.
  - `/infra/compose/`: Docker Compose files for different environment layers.
  - `/infra/traefik/`: Edge proxy and routing configurations.
  - `/infra/monitoring/`: Prometheus and Grafana dashboards.
- `/setup-guide/`: This documentation suite.

## Guide Index

1. [Infrastructure Provisioning](01-infrastructure-provisioning.md)
   - Server preparation, Docker installation, and security hardening.
2. [Database & Storage](02-database-and-storage.md)
   - Persistent data layers (Postgres, Redis, MinIO).
3. [Core Services](03-core-services.md)
   - Backend (Nest.js), Solver (FastAPI), and PDF Pipeline.
4. [Gateway & Routing](04-gateway-and-routing.md)
   - Traefik, SSL, and Blue-Green deployment logic.
5. [Monitoring & Logging](05-monitoring-and-logging.md)
   - Scaling visibility with Prometheus, Loki, and Grafana.
6. [Secrets & Security](06-secrets-and-security.md)
   - Secret management (Infisical) and server hardening.
7. [CI/CD Pipeline](07-cicd-pipeline.md)
   - Automated builds, DockerHub tagging, and Watchtower.
