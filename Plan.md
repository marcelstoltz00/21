# Developer Guide Plan

## Purpose

I am acting as the CI/CD planner for our capstone group.

The goal is to create a set of developer guides that help the team follow the same protocol across implementation, testing, and delivery. These guides should be:

- Clear
- Short
- Practical
- Easy to follow during day-to-day development

The main objective is to reduce confusion, improve consistency, and make onboarding and collaboration easier.

---

## What We Want to Achieve

We want precise, simple guides that:

- Define the expected workflow for each type of development task
- Make "done" easy to understand
- Standardize pull request expectations
- Reduce avoidable review friction
- Support a smoother local CI/CD process

---

## Proposed Guide Set

The current guide set should include:

1. Backend Development Guide
2. Frontend Development Guide
3. Server Guide
4. Unit Testing Guide
5. Integration Testing Guide
6. Local CI/CD Guide
7. Git Strategy Guide

---

## Suggested Structure for Every Guide

To keep everything consistent, each guide should use the same layout:

1. Purpose
   What this guide is for and when to use it.

2. Workflow
   The expected development flow from start to finish.

3. Definition of Done
   What must be true before the work is considered complete.

4. Pull Request Requirements
   What must be included before opening or merging a PR.

5. Tools / Environment
   Required tools, setup, or environments developers need to use.

6. Best Practices
   Key habits, conventions, and standards to follow.

7. Common Mistakes to Avoid
   Things that often cause review delays, CI failures, or inconsistency.

---

## Example Guide Direction: Backend Development Guide

### Purpose

This guide should help backend developers understand the expected workflow for building endpoints and backend features in a consistent way.

### Backend Development Notes

- Backend work should happen in its own feature branch
- Work should be opened as a PR into `dev`
- Swagger should be used for endpoint development and documentation
- Best-practice skills and conventions can be gathered from the relevant technology stack documentation

### Definition of Done

Backend features are considered done when:

- The work exists in its own feature branch
- The branch is being merged into `dev` through a PR
- Swagger definitions are complete and tested
- Unit and integration tests are complete
- CI passes successfully
- Required coverage expectations are met
- Merge conflicts are resolved

### Pull Request Requirements

PRs should include:

- A clear PR description
- All associated issues linked
- Only code-related changes
- Reviewer assigned
- Labels assigned
- Project assigned
- Milestone assigned
- Assignee assigned

### Configuration Expectations

- Configuration changes should not be mixed into normal feature branches where avoidable
- Files such as lockfiles or unrelated config should not be included unless they are required for the feature
- Config changes should be handled directly in `dev` when they are effectively hotfix-style changes

### Database Development Approaches

#### Using the Development Database

- Requires WireGuard and environment setup
- Intended for rich data testing, read flows, and business logic validation

#### Using PGLite

- Requires the correct environment variables
- Seeding should be updated as needed
- Intended for lightweight, ephemeral development and CI workflows
- Developers do not need to worry about preserving the data inside it

### Why This Matters

This kind of guide ensures that any developer working on a backend endpoint understands the expected flow, quality checks, and PR standards before review begins.

The goal is for PR reviews to become mostly:

- A read-through of the description
- A quick validation of CI
- A focused review of the code itself

---

## Initial Planning Notes

This idea is worth expanding because each guide can reduce ambiguity in a specific area of the project:

- Backend guide for endpoint and service workflows
- Frontend guide for UI implementation standards and review readiness
- Server guide for deployment, infrastructure, routing, monitoring, and operational changes
- Unit testing guide for isolated logic validation
- Integration testing guide for end-to-end feature confidence across components
- Local CI/CD guide for running the same checks before pushing
- Git strategy guide for branching, merging, and PR hygiene

---

## Next Step

The first draft of each guide now exists:

- [Master Development Guide](/Users/marcelstoltz/21/guides/master-development-guide.md)
- [Backend Development Guide](/Users/marcelstoltz/21/guides/backend-development-guide.md)
- [Frontend Development Guide](/Users/marcelstoltz/21/guides/frontend-development-guide.md)
- [Server Guide](/Users/marcelstoltz/21/guides/server-guide.md)
- [Unit Testing Guide](/Users/marcelstoltz/21/guides/unit-testing-guide.md)
- [Integration Testing Guide](/Users/marcelstoltz/21/guides/integration-testing-guide.md)
- [Local CI/CD Guide](/Users/marcelstoltz/21/guides/local-cicd-guide.md)
- [Git Strategy Guide](/Users/marcelstoltz/21/guides/git-strategy-guide.md)

The next step should be to review these drafts with the team and tighten any project-specific rules, commands, or templates.
