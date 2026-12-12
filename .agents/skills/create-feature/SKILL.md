---
name: create-feature
description: >
  Design and implement new user-facing functionality
  in Little Talks using the existing React Native,
  Expo and FSD architecture. Use when the developer
  requests a new feature, user interaction, screen,
  or domain behavior. Do not use for unrelated bug
  fixes, explanations, or cosmetic changes.
---

# Create Feature

## Objective

Deliver the simplest maintainable implementation
that satisfies the requested requirements and
follows the project's AGENTS.md instructions.

## Step 1. Understand the Requirements

- Identify the user goal.
- Define the expected behavior.
- Identify acceptance criteria.
- Identify relevant edge cases.
- Clarify meaningful ambiguities.
- Distinguish planning requests from
  implementation requests.

Do not modify files when only a plan
or explanation is requested.

## Step 2. Inspect Existing Code

Read only relevant project files.

Identify:

- Existing domain entities.
- Related features and widgets.
- Reusable UI components.
- Existing state management patterns.
- Navigation requirements.
- Localization requirements.
- Available validation tools.

Do not assume functionality exists
without inspecting the source code.

## Step 3. Design the Architecture

Determine the appropriate FSD layers.

Consider:

- Domain model responsibilities.
- User interaction responsibilities.
- Component composition.
- Public API boundaries.
- State ownership.
- Persistence requirements.
- Runtime validation.
- Compare viable architectural alternatives,
  not intentionally inferior implementations.
- Consider extending existing slices before
  creating new ones.
- Verify that identifiers used for persistence
  are unique and stable.
- Clearly define which module owns each
  piece of state and domain operation.
- Distinguish in-memory state updates from
  asynchronous persistence.

For non-trivial architectural decisions,
compare a minimal solution with a more
extensible alternative.

Choose the simplest sufficient solution.

Do not create a new slice, store, hook,
or abstraction without a clear responsibility.

## Step 4. Present the Plan

For non-trivial features, explain:

- Proposed architecture.
- Files to create or modify.
- Existing code to reuse.
- State and data flow.
- Important trade-offs.
- Validation strategy.

Request approval when AGENTS.md requires it.

Stop here if the developer requested
architecture planning only.

## Step 5. Implement

- Keep changes focused on the task.
- Follow existing naming conventions.
- Respect FSD dependency direction.
- Import through public APIs.
- Reuse shared UI and theme tokens.
- Localize new interface strings.
- Preserve accessibility.
- Handle relevant loading and empty states.
- Avoid unrelated refactoring.

## Step 6. Validate

- Review the resulting diff.
- Run npm run typecheck after TypeScript changes.
- Run lint if properly configured.
- Run relevant existing tests if available.
- Check feature-specific acceptance criteria.
- Fix issues introduced by the implementation.

If runtime behavior cannot be verified,
provide a manual verification checklist.

Do not claim that unexecuted checks passed.

## Step 7. Report

Provide the final report in Russian:

1. Implemented functionality.
2. Architectural decisions and their reasons.
3. Created and modified files.
4. Validation results.
5. Remaining limitations.
6. Manual verification steps if necessary.

Explain important engineering concepts
without unnecessary theoretical detail.
