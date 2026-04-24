# Backend Development Guide

## Purpose

This guide defines the expected workflow for building backend features and endpoints in a consistent, review-friendly way.

Use this guide when:

- Creating or updating backend endpoints
- Adding backend business logic
- Working with the database layer
- Working on auth, queueing, or cache-backed backend flows
- Working on the scheduling solver service
- Preparing backend work for review and merge

## Workflow (Test-Driven Development)

1. Create a feature branch from `dev`
2. Identify which backend service owns the change
3. Write a failing unit or integration test using **Vitest** (e.g., verifying a new endpoint or business rule)
4. Implement the backend feature or endpoint (use **PGLite** for database mocking during tests)
5. Refactor the code to ensure it's clean and the tests continue to pass (Red-Green-Refactor)
6. Update or create the required Swagger definitions
7. Run all tests locally to verify no regressions
8. Resolve any issues before opening a PR
9. Open a PR into `dev`
10. Ensure CI passes and review requirements are complete

## Definition of Done

Backend work is considered done when:

- The work is in its own feature branch
- A PR has been opened into `dev`
- Swagger definitions are complete and tested
- Unit tests are complete
- Integration tests are complete
- Any cross-service contract changes are documented
- CI passes successfully
- Coverage expectations are met
- Merge conflicts are resolved

## Pull Request Requirements

Every backend PR should include:

- A clear PR description
- All related issues linked
- Only the changes required for the feature
- Reviewer assigned
- Labels assigned
- Project assigned
- Milestone assigned
- Assignee assigned

The goal is for the PR review to be mostly:

- A review of the description
- A check that CI passed
- A focused review of the code itself

## Tools / Environment

### Core Backend Stack

- `NestJS` is the default framework for the main backend API
- `Drizzle ORM` is used for data access and database modeling, combining the best of TypeORM and Prisma for high performance
- `PostgreSQL` is the primary database
- `Redis` is used for session and cache-related workloads
- `BullMQ` is used for background jobs such as PDF parsing
- `Better Auth` is used for authentication flows

### Scheduling Solver Service

- Use `Python` with `FastAPI` for the scheduling solver service
- Use `Google OR-Tools (CP-SAT)` for constraint-based scheduling logic
- Treat the solver as a focused service boundary with a clear request and response contract

### API Documentation

- Use Swagger for endpoint design and documentation
- Keep endpoint definitions complete and testable

### Development Database

- Requires WireGuard and environment setup
- Use this when rich development data is helpful for reading and validating business logic

### PGLite

- Requires the correct environment variables
- Update seed data when needed
- Use this for lightweight, ephemeral local development and CI workflows

## Best Practices

- Keep backend work isolated to a single feature branch
- Keep PRs focused and easy to review
- Treat Swagger as part of the feature, not as an afterthought
- Keep NestJS modules and service boundaries clear
- Keep Drizzle schemas and migrations aligned with the actual data model
- Be explicit about whether logic belongs in the main API or the solver service
- Use Redis and BullMQ only when asynchronous work or low-latency state is justified
- Validate business logic with realistic test cases
- Use the official documentation for your stack when applying best practices

## Common Mistakes to Avoid

- Opening a PR before tests are complete
- Forgetting to update Swagger definitions
- Hiding major schema or contract changes inside an unrelated PR
- Mixing API logic, solver logic, and infrastructure concerns together
- Mixing unrelated changes into the same PR
- Leaving merge conflicts unresolved
- Depending on fragile local data setups when an ephemeral setup is enough

## Configuration Notes

- Avoid mixing unrelated configuration changes into normal feature branches
- Do not include lockfiles or unrelated config changes unless they are required for the feature
- Treat urgent configuration-only fixes separately when they need to go directly into `dev`
