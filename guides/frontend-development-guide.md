# Frontend Development Guide

## Purpose

This guide defines how frontend work should be built, checked, and prepared for review so the team delivers a consistent user experience and cleaner PRs.

Use this guide when:

- Building new UI features
- Updating existing screens or components
- Connecting frontend views to backend endpoints
- Preparing frontend work for review

## Workflow

1. Create a feature branch from `dev`
2. Confirm the feature scope and UI expectations
3. Build the interface in small, testable pieces
4. Connect the UI to the required API or mock data
5. Verify loading, success, and failure states
6. Run local checks and verify the flow manually
7. Open a PR into `dev`
8. Fix review feedback and ensure CI passes

## Definition of Done

Frontend work is considered done when:

- The feature is implemented in its own branch
- The UI matches the expected feature behavior
- Loading, success, and error states are handled
- Related components are tested where required
- The feature is manually verified
- CI passes successfully
- The PR is ready for review into `dev`

## Pull Request Requirements

Every frontend PR should include:

- A clear PR description
- Linked issues or feature references
- A short explanation of the user-facing change
- Screenshots or recordings when the UI changed
- Reviewer assigned
- Labels assigned
- Project assigned
- Milestone assigned
- Assignee assigned

## Tools / Environment

- `Next.js` is the default frontend framework
- `shadcn/ui` should be used for shared component consistency
- `Tailwind CSS` should be used for styling and layout
- `pnpm` is the default package manager
- Access to the backend environment or mock data is required where needed
- Shared design references should be used when available
- Local CI checks should cover linting, tests, and build validation

## Best Practices

- Keep components small and readable
- Reuse existing UI patterns before creating new ones
- Prefer extending `shadcn/ui` patterns over inventing one-off components
- Keep Tailwind class usage intentional and readable
- Respect Next.js routing and data-fetching conventions used by the project
- Make state handling explicit and easy to follow
- Check error, loading, and empty states
- Keep styling changes scoped to the feature
- Make the UI easy to review by avoiding unrelated refactors

## Common Mistakes to Avoid

- Shipping UI work without checking responsive behavior
- Bypassing shared component patterns without a clear reason
- Ignoring error states or edge cases
- Mixing styling cleanups with feature work
- Leaving inconsistent naming across components
- Opening PRs without visual evidence for major UI changes
