# 07 - CI/CD Pipeline

The automation engine of the Timetable Scheduling System.

## 1. GitHub Actions (The CI)
Workflows are located in `.github/workflows/`.
- **Validation**: Every PR runs Vitest (Unit) and Playwright (E2E) using **PGLite** and standard testing flows.
- **Linting/Formatting**: Validates Husky pre-commit hooks remotely.
- **Build**: On merge to `main`, Docker images are built for all services (Frontend, Backend, Solver, PDF Parser).
- **Registry**: Images are pushed to a single DockerHub repository using specific tags:
  - `user/21-app:backend-latest`
  - `user/21-app:solver-latest`
  - `user/21-app:frontend-latest`
  - `user/21-app:pdf-parser-latest`

## 2. Watchtower (The CD)
Watchtower runs on the server as a lightweight container.
- **Role**: It polls the DockerHub registry for updated image tags.
- **Action**: When a new image is detected, Watchtower automatically pulls it and restarts the target container with the new code.
- **Polling**: Configured to poll continuously (e.g., every 5 minutes).

## 3. Deployment Flow
1. Developer pushes features to `main`.
2. GitHub Actions runs test suite (Vitest + PGLite).
3. On success, builds and pushes Docker images to DockerHub.
4. Watchtower on the production server detects new images and redeploys smoothly.
5. Traefik (with Blue-Green config) routes traffic to the updated containers.

## 4. Examiner Demo
This workflow demonstrates real "Continuous Deployment" without manual server intervention—a high-value mark for Capstone projects. Everything from code pushing to live deployment is automated and observable in GitHub.
