# Server Guide

## Purpose

This guide defines how server-side infrastructure should be understood, changed, and maintained for the project.

Use this guide when:

- Working on deployment or hosting configuration
- Updating reverse proxy or routing rules
- Changing infrastructure services
- Working on monitoring, storage, queues, or server-level operations
- Reviewing production-adjacent infrastructure changes

## Workflow

1. Create a feature branch from `dev`
2. Identify which infrastructure component is being changed
3. Confirm the operational impact of the change
4. Update configuration in a focused and reviewable way
5. Validate locally or in a safe environment where possible
6. Open a PR into `dev`
7. Confirm CI and deployment-related checks pass
8. Coordinate rollout if the change affects runtime behavior

## Definition of Done

Server and infrastructure work is considered done when:

- The affected service or configuration is clearly identified
- The change is documented well enough to review safely
- Deployment risk is understood
- Monitoring impact is considered
- Rollback or recovery considerations are clear where needed
- CI passes successfully
- The PR is ready to merge into `dev`

## Pull Request Requirements

Every infrastructure or server PR should include:

- A clear description of the change
- The service or layer being affected
- Any runtime or deployment impact
- Any environment variable or secret implications
- Linked issues where applicable
- Reviewer assigned
- Labels assigned
- Project assigned
- Milestone assigned
- Assignee assigned

## Tools / Environment

### Deployment and Runtime

- `Docker` is used to package services
- `DockerHub` is used for image distribution
- `Watchtower` is used for automated container update workflows

### Routing and Exposure

- `Traefik` is used as the reverse proxy
- Traefik is responsible for SSL, CORS, domain management, and blue-green deployment support

### Storage and Services

- `PostgreSQL` is the primary relational database
- `Redis` supports sessions, cache, and queue-backed workloads
- `BullMQ` runs on top of Redis for background jobs
- `MinIO` is used for S3-compatible object storage

### Monitoring

- `Prometheus` is used for metrics collection
- `Grafana` is used for metrics visualization and dashboards
- `Loki` is used for centralized log aggregation and querying
- `PostHog` is used for product analytics and user-behavior visibility where needed

## Best Practices

- Keep infrastructure PRs tightly scoped
- Separate application logic changes from infrastructure changes where possible
- Be explicit about service boundaries and runtime dependencies
- Prefer documented, reproducible configuration over manual server tweaks
- Consider observability as part of the change, not after the change
- Make sure metrics, logs, and analytics implications are considered together for production-facing changes
- Call out changes that affect networking, storage, auth, or deployment behavior

## Common Mistakes to Avoid

- Mixing infrastructure changes into unrelated feature PRs
- Changing runtime behavior without documenting the operational impact
- Making reverse proxy changes without checking routing implications
- Introducing monitoring blind spots during deployment changes
- Shipping changes without thinking about logs, metrics, or analytics visibility
- Treating production-adjacent configuration as low-risk by default
