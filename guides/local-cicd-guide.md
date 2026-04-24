# Local CI/CD Guide

## Purpose

This guide defines the checks developers should run locally before pushing code so fewer issues are discovered late in CI.

Use this guide when:

- Finishing a feature
- Preparing a PR
- Investigating CI failures
- Acting as the local CI/CD runner before code is pushed
- Validating that a branch is ready for review

## Workflow (TDD First)

As a core part of **Test-Driven Development (TDD)**, your local validation loop is the fastest feedback you have. You must continuously run tests while developing.

1. Pull the latest `dev` changes
2. Rebase or merge as required by the team workflow
3. Run the local validation steps (Running **Vitest** for Unit tests and **Playwright** for E2E tests)
4. Ensure 100% of the tests pass. If you've been doing Red-Green-Refactor, no tests should be failing.
5. Run the relevant GitHub Actions workflow locally with `act` where applicable
6. Fix failures before pushing
7. Push the branch and open or update the PR
8. Confirm remote CI passes

## Definition of Done

Local CI/CD preparation is considered done when:

- The branch is up to date enough to review safely
- Linting passes
- Unit tests pass
- Integration tests pass where required
- Build or compile checks pass
- The relevant local CI workflow has been exercised where possible
- The feature can be pushed with confidence

## Pull Request Requirements

Before requesting review, make sure:

- Local checks were run
- CI-relevant failures were fixed before push
- The PR description explains what was validated locally
- Reviewer assigned
- Labels assigned
- Project assigned
- Milestone assigned
- Assignee assigned

## Tools / Environment

- `pnpm` is the default package manager for Node.js services and frontend work
- `GitHub Actions` is the CI platform this guide should mirror locally
- `act` should be used to run GitHub Actions workflows locally when a branch needs CI parity before push
- `Docker` should be used where local services need to match deployment behavior
- Database or seed setup needed for local verification
- Environment variables required to match CI behavior as closely as possible
- `PGLite` can be used for lightweight local and CI-friendly database workflows
- `WireGuard` is required when using the shared development database

## Best Practices

- Run the same checks consistently before every PR
- Fix issues locally before relying on CI to reveal them
- Align local commands with the same build, test, and validation steps used in GitHub Actions
- Use `act` when you need to behave like the local CI/CD runner and validate workflow logic before pushing
- Use Docker when service parity matters for debugging or verification
- Keep local setup documented and reproducible
- Use lightweight local databases or ephemeral setups where appropriate
- Treat CI as confirmation, not first discovery

## Common Mistakes to Avoid

- Pushing code without running tests
- Ignoring lint or build warnings that later fail in CI
- Skipping `act` for workflow-sensitive changes and relying only on remote CI to validate them
- Running ad hoc local steps that do not reflect the actual CI pipeline
- Using an outdated branch when opening a PR
- Depending on undocumented local setup steps
- Treating CI failures as someone else’s problem
