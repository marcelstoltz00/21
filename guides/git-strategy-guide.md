# Git Strategy Guide

## Purpose

This guide defines how we use branches and pull requests so collaboration stays clean, predictable, and easy to review.

Use this guide when:

- Starting new work
- Naming branches
- Opening pull requests
- Preparing work for merge into `dev`

## Workflow (TDD Git Flow)

1. Start from the latest `dev`
2. Create a dedicated feature branch
3. **Write a failing test for your next unit of work** (e.g., using Vitest or Playwright) and commit it (e.g., `test: add failing test for ...`)
4. Build the feature code to pass the test and commit it (e.g., `feat: ...`)
5. Refactor the code for quality and commit it 
6. Sync with `dev` regularly
7. Open a PR into `dev`, with the PR description explicitly mentioning the newly added tests
8. Resolve feedback, conflicts, and CI issues
9. Merge once the branch is approved and tests pass

## Definition of Done

Git workflow is considered correctly followed when:

- Work is isolated in a dedicated branch
- The branch targets `dev`
- The PR is complete and review-ready
- Related issues are linked
- Merge conflicts are resolved
- CI passes successfully
- The branch history is understandable enough to review

## Pull Request Requirements

Every PR should include:

- A clear title
- A clear description
- Linked issues
- Reviewer assigned
- Labels assigned
- Project assigned
- Milestone assigned
- Assignee assigned

PRs should stay focused on one area of work wherever possible.

## Tools / Environment

- Git configured correctly on the local machine
- Access to the repository’s branch and PR conventions
- Local environment ready to sync with `dev` and run checks before push

## Best Practices

- Create one branch per feature or task
- Keep commits meaningful and scoped
- Keep PRs small enough to review efficiently
- Sync with `dev` often enough to reduce conflict risk
- Link work back to the relevant issue or ticket
- Make branch and PR names easy to understand

## Common Mistakes to Avoid

- Working directly on `dev`
- Mixing multiple unrelated features in one branch
- Opening oversized PRs that are hard to review
- Leaving stale branches unsynced for too long
- Merging with unresolved conflicts or unclear history
