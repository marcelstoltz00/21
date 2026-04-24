# Unit Testing Guide

## Purpose

This guide defines how we write and maintain unit tests so logic can be validated quickly and consistently.

Use this guide when:

- Testing utility functions
- Testing isolated business logic
- Testing component behavior in isolation
- Adding coverage for bug fixes

## Workflow (TDD Foundation)

Unit testing forms the absolute core of our **Test-Driven Development (TDD)** workflow. The fundamental rule is: **Always write the failing test first.** 

1. Identify the logic that should be tested in isolation
2. Define the expected inputs, outputs, and edge cases
3. **Red (Failing)**: Write the failing unit test using **Vitest** *before* you write the feature logic
4. **Green (Pass)**: Write the minimal feature logic necessary to pass the test
5. **Refactor**: Clean up code and remove duplicate logic without breaking your test suite
6. Run the unit test suite locally to confirm
7. Include the new tests in the PR

## Definition of Done

Unit testing work is considered done when:

- The important logic paths are covered
- Happy path and edge cases are tested
- Tests are readable and stable
- Test names clearly describe behavior
- The unit test suite passes locally
- CI passes successfully

## Pull Request Requirements

Every PR with unit testing changes should include:

- A clear explanation of what behavior is being tested
- Linked issues where applicable
- Only relevant test and implementation changes
- Reviewer assigned
- Labels assigned
- Project assigned
- Milestone assigned
- Assignee assigned

## Tools / Environment

- `Vitest` is the default unit test framework
- Local mocking or stubbing tools should stay aligned with project conventions
- Test coverage reporting should be reviewed in CI

## Best Practices

- Keep unit tests small and focused
- Test behavior, not implementation details where possible
- Use descriptive test names
- Keep NestJS, Next.js, and utility-layer tests isolated from integration concerns
- Cover boundary cases and failure paths
- Add tests for bugs before or alongside the fix
- Keep tests deterministic and independent

## Common Mistakes to Avoid

- Writing tests that depend on external systems
- Over-mocking to the point that tests lose value
- Combining too many behaviors in one test
- Leaving flaky tests unresolved
- Treating coverage numbers as more important than useful assertions
