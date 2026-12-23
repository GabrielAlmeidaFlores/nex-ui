---
name: component-testing
description: Verify Nex UI component contracts, theme behavior, browser accessibility, coverage, and visual output.
---

# Component testing

## Activation

Use for unit tests, interaction tests, coverage changes, browser accessibility,
responsive verification, or screenshot baselines.

## Implementation

1. Read the relevant component contract, tests, `vitest.config.ts`,
   `playwright.config.ts`, and `tests/AGENTS.md`.
2. Assert public behavior and accessible semantics rather than implementation
   details. Exercise meaningful variants, disabled/loading/invalid states,
   keyboard paths, theme preference, persistence, and error handling as
   applicable.
   For loading APIs, cover pending labels, disabled actions, decorative
   indicators, determinate versus indeterminate progress, and reduced motion.
3. Use jsdom for component contracts; use Playwright for real CSS, responsive
   layout, axe, focus behavior, and screenshots.
4. Keep browser state, viewport, motion, theme, and content deterministic. Test
   light and dark themes where appearance or semantic tokens change.
5. Add a regression test that fails for the defect being fixed. Preserve
   mandatory coverage thresholds and test discovery.

## Validation

Run the focused Vitest file, `pnpm test` with coverage, relevant Playwright
specs, then the full `pnpm quality`.

## Remediation

When tests fail, inspect actual output and reproduce the expected contract.
Correct source or an incorrect assertion based on evidence. Do not use
`.skip`, `test.only`, relaxed coverage, screenshot replacement without review,
or suppressed errors.

## Definition of done

The regression is directly covered; both unit and browser validations
appropriate to the behavior pass with all coverage gates intact.
