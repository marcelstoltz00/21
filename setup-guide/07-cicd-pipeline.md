# 07 - CI/CD Pipeline

The automation engine of the Timetable Scheduling System. The goal of CI/CD is to remove the human element from moving code from a developer's laptop to the production server.

## 1. GitHub Actions (The Continuous Integration)
Workflows are located in `.github/workflows/`. GitHub Actions is triggered automatically whenever code is pushed.

- **Validation**: Every PR runs Vitest (Unit) and Playwright (E2E) using **PGLite** and standard testing flows.
  - *Reasoning*: This natively enforces our Test-Driven Development (TDD) rules. A developer cannot merge broken code because the PR will visually fail its checks if the `expect()` statements fail. PGLite runs the tests incredibly fast in memory.
- **Linting/Formatting**: Validates Husky pre-commit hooks remotely.
  - *Reasoning*: Ensures uniform code styling (spaces, brackets) regardless of which IDE the developer used.
- **Build & Registry**: On merge to `main`, Docker images are built for all services and pushed to DockerHub as `user/app:backend-latest`, etc.
  - *Reasoning*: Building images in the cloud means our production server doesn't waste CPU/RAM compiling code. It just receives the final, optimized binary package.

## 2. Watchtower (The Continuous Deployment)
Watchtower runs on our Ubuntu production server as a lightweight, invisible background container.

- **Role**: It polls the DockerHub registry for our specific image tags (e.g., `backend-latest`).
- **Action**: When Watchtower notices that GitHub Actions just pushed a new `backend-latest` image, it automatically pulls it down to the server, shuts down the old Nest.js container, and starts the new one.
- *Reasoning*: This gives us "Push to Deploy". A developer merges a PR, and 5 minutes later, it is live on the server with zero manual SSH commands required. It is infinitely safer and faster than manually deploying via `git pull` on the server.

## 3. End-to-End Deployment Flow
Understanding exactly how code gets to the user:
1. Developer pushes a new route to `main`.
2. GitHub Actions wakes up, installs dependencies, and runs the Vitest suite.
3. Tests turn Green. GitHub Actions bundles the Node.js code into a tiny Alpine Linux Docker image.
4. GitHub Actions pushes that image to DockerHub.
5. Watchtower (sitting on our server) checks DockerHub, realizes there's an update, and pulls it down.
6. Watchtower dynamically replaces the old container.
7. Traefik immediately maps incoming web traffic to the newly created container.

## 4. Examiner Demo
This workflow demonstrates true "Continuous Deployment". 
- *Reasoning*: Most university projects require students to manually click around servers to update them. Having a fully observable, GitOps-driven deployment workflow is an enterprise-grade standard that sets this Capstone apart.
