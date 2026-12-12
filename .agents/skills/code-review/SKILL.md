---
name: code-review
description: >
  Review existing code or Git changes in Little Talks
  for correctness, architecture, maintainability,
  performance and potential regressions.
  Use when the developer requests a code review,
  pull request review or implementation audit.
  Do not modify files unless explicitly requested.
---

# Code Review

## Objective

Identify concrete engineering problems and risks
in existing code while respecting AGENTS.md.

## Step 1. Determine Review Scope

- Identify the files or changes to review.
- Inspect the Git diff when reviewing changes.
- Read relevant surrounding code.
- Understand the intended behavior.
- Preserve the developer's existing changes.

Review in read-only mode by default.

## Step 2. Review Correctness

Check for:

- Logic errors.
- Runtime errors.
- Invalid assumptions.
- Missing edge cases.
- Incorrect state updates.
- Asynchronous state issues.
- Persistence and hydration problems.
- Potential regressions.

## Step 3. Review Architecture

Check for:

- FSD dependency violations.
- Incorrect layer responsibilities.
- Public API violations.
- Circular dependencies.
- Duplicated business logic.
- Unnecessary abstractions.
- Incorrect state ownership.

## Step 4. Review React and React Native

Check for:

- Rules of Hooks violations.
- Incorrect effect dependencies.
- Unnecessary effects.
- Unnecessary global state.
- Stale closures.
- Missing or unstable list keys.
- Meaningful performance problems.
- Platform compatibility issues.
- Accessibility problems.

Do not recommend memoization without
a concrete reason.

## Step 5. Review Project Conventions

Check:

- Existing shared UI usage.
- Theme and typography tokens.
- All supported themes.
- Russian and English localization.
- Expo Router conventions.
- TypeScript safety.
- Existing storage patterns.

## Step 6. Classify Findings

Use the following severity levels:

- Critical: crashes, data loss, security issues.
- High: significant bugs or regressions.
- Medium: maintainability or architectural problems.
- Low: minor improvements and readability issues.

For every finding provide:

- Severity.
- File and relevant line.
- Description of the problem.
- Reason it matters.
- Recommended solution.

Distinguish confirmed defects from potential risks.

Do not report personal style preferences as bugs.

Do not invent findings when no problems exist.

## Step 7. Validate

Run relevant available checks when appropriate.

Report which checks were actually executed.

Do not claim that runtime behavior was verified
unless it was actually tested.

## Step 8. Report

Respond in Russian.

Present findings ordered by severity.

Explain important engineering concepts.

Provide a concise overall assessment.

Do not modify source files unless the developer
explicitly requests implementation.
