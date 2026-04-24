# Master Development Guide

## Purpose

This guide connects all project development guides into one shared workflow.

It should be the first guide a team member reads because it explains:

- How the guide set is organized
- Which guide to use for which type of work
- How the guides fit together during normal development
- What standards apply across the whole team

## Core Team Goals (TDD First)

Our guide system strongly emphasizes **Test-Driven Development (TDD)** and is designed to keep development:

- Correct from the start (driven by failing tests)
- Consistent
- Easy to review and refactor
- Easy to onboard into
- Aligned with CI/CD expectations
- Focused on small, clear, high-quality, fully-tested changes

The single core philosophy: **Write the test before you write the code.**

## Guide Map

Use the following guides together:

- [Backend Development Guide](/Users/marcelstoltz/21/guides/backend-development-guide.md)
  For backend endpoints, business logic, Swagger updates, and database-related feature work.
- [Frontend Development Guide](/Users/marcelstoltz/21/guides/frontend-development-guide.md)
  For UI implementation, frontend feature delivery, and review-ready interface changes.
- [Server Guide](/Users/marcelstoltz/21/guides/server-guide.md)
  For infrastructure, deployment, reverse proxy, storage, monitoring, logging, analytics, and runtime operations.
- [Unit Testing Guide](/Users/marcelstoltz/21/guides/unit-testing-guide.md)
  For testing isolated logic, utilities, and component behavior.
- [Integration Testing Guide](/Users/marcelstoltz/21/guides/integration-testing-guide.md)
  For validating interactions between services, data layers, and feature flows.
- [Local CI/CD Guide](/Users/marcelstoltz/21/guides/local-cicd-guide.md)
  For the checks developers should run before pushing or requesting review.
- [Git Strategy Guide](/Users/marcelstoltz/21/guides/git-strategy-guide.md)
  For branch management, PR structure, and collaboration workflow.

## Recommended Reading Order

New team members should read the guides in this order:

1. Master Development Guide
2. Git Strategy Guide
3. Local CI/CD Guide
4. Backend Development Guide, Frontend Development Guide, or Server Guide, depending on role
5. Unit Testing Guide
6. Integration Testing Guide

## Shared Development Flow

The expected team workflow is:

1. Start from `dev`
2. Create a dedicated feature branch
3. Build the feature using the relevant backend, frontend, or server guide
4. Add or update unit tests where needed
5. Add or update integration tests where needed
6. Run local CI/CD checks
7. Open a clean PR into `dev`
8. Resolve review comments, conflicts, and CI failures
9. Merge once the work meets the agreed standard

## Which Guide to Use

Use this quick routing model during development:

- If you are building APIs, backend logic, or database-related functionality, use the backend guide
- If you are building screens, components, or user-facing flows, use the frontend guide
- If you are changing deployment, routing, runtime services, or infrastructure, use the server guide
- If you are working on observability, logging, analytics, or operational visibility, use the server guide
- If you are validating isolated logic, use the unit testing guide
- If you are validating feature behavior across multiple parts of the system, use the integration testing guide
- If you are preparing to push or troubleshoot CI readiness, use the local CI/CD guide
- If you are creating branches, syncing work, or preparing PRs, use the git strategy guide

## Shared Standards Across All Guides

These expectations apply no matter which guide you are using:

- Work should happen in a dedicated branch
- PRs should target `dev`
- PRs should be clear, focused, and easy to review
- Related issues should be linked
- Review metadata should be completed
- Tests should be added or updated where needed
- CI should pass before merge
- Merge conflicts should be resolved before review completion

## Definition of Done at the Project Level

Work is only considered fully ready when:

- The correct guide workflow has been followed
- The feature is implemented and verified
- Required tests have been completed
- Local checks have been run
- The PR is complete and review-ready
- CI passes successfully
- The work can be merged into `dev` without open process issues

## How to Maintain This Guide Set

This master guide should be updated whenever:

- A new guide is added
- Team workflow changes
- PR requirements change
- CI/CD expectations change
- Tooling or environment setup changes

The goal is to keep this guide set useful as a working standard, not just as static documentation.
