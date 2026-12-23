# Quality gates

`pnpm quality` is the canonical package validation sequence:

1. Parse actual source comments and reject suppressions.
2. Run ESLint with zero tolerated warnings and strict TypeScript.
3. Run Stylelint, semantic token checks, and dependency-cruiser.
4. Run package component/theme tests with enforced coverage thresholds; the
   source-only gallery is excluded because it is not shipped in the library.
5. Run Playwright theme, accessibility, responsive, and visual tests.
6. Validate agent/skill documentation and formatting.
7. Build ESM, declarations, and CSS; inspect packed package contents.
8. Install the packed artifact into a temporary consumer and build/render it.

Pre-commit runs the focused source, lint, type, unit, and governance checks.
Pre-push and CI run the full canonical command. Failures are not suppressed or treated as
success. To remediate, reproduce the smallest failing check, fix the root
cause, run its focused test, and then rerun the canonical suite.
