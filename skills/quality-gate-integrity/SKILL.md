---
name: quality-gate-integrity
description: Diagnose failures and maintain Nex UI lint, type, style, test, architecture, and CI quality gates without bypasses.
---

# Quality gate integrity

## Activation

Use for any quality failure or when changing ESLint, TypeScript, Stylelint,
custom validators, scripts, hooks, CI, or coverage.

## Implementation

1. Read `AGENTS.md`, the exact failing command output, the corresponding
   config, custom rule, test, and `docs/engineering/QUALITY_GATES.md`.
2. Reproduce the smallest failure. Trace it to a source, configuration, tool
   compatibility, or test-contract cause.
3. Fix the underlying cause while preserving every existing gate. Add a
   focused regression test for behavior or custom validation.
   Never use `.gitignore` to hide source, tests, or quality-gate artifacts.
4. Preserve `noInlineConfig`, unused inline-config errors, `--max-warnings=0`,
   strict TypeScript, coverage thresholds, architecture boundaries, and source
   comment checking.
5. Run the focused check, related checks, then canonical `pnpm quality`.

## Validation

Inspect exit status and full output. Verify the previously failing command
passes and that dependent gates still execute. CI, hooks, and local scripts
must propagate failures.
When changing ignore rules, verify representative paths with
`git check-ignore -v --no-index` and inspect tracked ignored files.

## Remediation

Never add suppressions, skip tests, ignore dependencies, weaken severity,
reduce thresholds, drop targets, swallow failures, or replace a validator with
a success-shaped fallback. For a genuine technical incompatibility, record
evidence and request approval before changing the centralized contract.

## Definition of done

Root cause is fixed, regression is covered, no validation requirement was
weakened, and canonical checks pass.
