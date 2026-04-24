# Integration Testing Guide

## Purpose

This guide defines how we test the interaction between parts of the system so features work together as expected.

Use this guide when:

- Testing endpoint-to-database behavior
- Testing service integration across modules
- Testing frontend and backend flows through the browser when required
- Validating end-to-end feature flows within the application boundary
- Confirming that a feature works with realistic data and dependencies

## Workflow (TDD Integration Focus)

Testing endpoint-to-database behavior and external services should be done **test-first** to guarantee reliable architecture interaction boundaries.

1. Identify the feature flow or system interaction to validate
2. Prepare the correct environment and test data (e.g., using **PGLite** for database mocking)
3. Write the failing integration test (e.g., in **Vitest**) that asserts the correct HTTP response or database state
4. Write the application code to satisfy the integration test bounds
5. Run the tests locally and ensure they are now green
6. Refactor code and stabilize test setup
7. Open a PR into `dev`
8. Confirm CI passes

## Definition of Done

Integration testing work is considered done when:

- The full interaction being changed is covered
- Test data is reliable and understandable
- External dependencies are handled in the approved way
- Tests pass locally
- CI passes successfully
- The feature can be reviewed with confidence across system boundaries

## Pull Request Requirements

Every PR with integration testing changes should include:

- A clear description of the integrated flow being tested
- Linked issues where applicable
- Notes about required environment or seed data changes
- Reviewer assigned
- Labels assigned
- Project assigned
- Milestone assigned
- Assignee assigned

## Tools / Environment

- `Playwright` is the default browser-based end-to-end testing tool
- Project integration test tooling should cover service and database interaction where applicable
- Access to the correct local or ephemeral database setup
- Environment variables required for realistic execution
- Seed data or fixtures that reflect the feature flow

## Best Practices

- Test real interactions that matter to feature confidence
- Keep setup predictable and easy to reproduce
- Prefer realistic flows over overly artificial test setups
- Use Playwright for user-facing flow validation where browser behavior matters
- Use ephemeral environments when possible
- Keep integration tests aligned with how the system is actually used

## Common Mistakes to Avoid

- Confusing integration tests with unit tests
- Using browser tests for logic that should be covered by unit tests instead
- Relying on fragile shared state
- Writing tests that are hard to reproduce locally
- Ignoring seed data maintenance
- Leaving long-running or flaky tests unaddressed
