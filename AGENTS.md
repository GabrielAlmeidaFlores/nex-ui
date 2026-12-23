# Nex UI engineering instructions

## Purpose and architecture

- Nex UI is an independent React component package. It must build and validate
  without NexSignVault or any NexSignVault-local workspace package.
- Keep generic components, themes, tokens, accessibility behavior, and reusable
  UI hooks here. Keep product workflows, business state, translations, and
  domain-specific mappings in consuming applications.
- Expose intentional APIs only from `src/index.ts`; do not import private
  component paths from consumers.
- Source modules use `@/` aliases. External generic UI libraries are isolated
  in an approved adapter; currently only `src/adapters/icon-adapter.tsx`
  imports Lucide React.
- Use semantic theme variables for component colors. The token checker enforces
  light/dark completeness, references, cycles, and component color usage.
- Keep visual styles in CSS Modules unless a token stylesheet requires a
  namespaced custom property.

## Implementation and documentation

- Reuse an existing public component before creating a new one. Check the
  inventory, gallery, and Graphify when available.
- Keep interfaces focused, keyboard accessible, localized by the consumer,
  and independent of vendor-specific types.
- Document exported declarations and public interface properties with
  meaningful English JSDoc/TSDoc. The public-documentation ESLint rule enforces
  this contract.
- Use JSDoc/TSDoc only for source comments. Standalone line, block, CSS, HTML,
  and shell comments are prohibited; `pnpm check:source-comments` parses actual
  comments across ESLint-excluded files.
- Preserve strict TypeScript, semantic condition names, explicit errors, and
  accessible native semantics. Do not introduce unsafe `any` or unchecked
  assertions.

## Validation and governance

- Run the smallest relevant test during implementation, then run `pnpm quality`.
- Before work, read this file and every `AGENTS.md` on the path from the
  repository root to the target; tool discovery differs, so do not assume
  automatic inheritance. Local rules extend, never weaken, ancestors.
- New directories inherit by default. Evaluate ownership and distinct rules
  before adding a boundary; follow
  [instruction governance](./docs/engineering/AGENT_INSTRUCTION_GOVERNANCE.md).
- Every implemented public component needs gallery coverage and behavior tests.
- Keep `AGENTS.md` and `SKILL.md` files at or below 200 physical lines.
- Activate applicable workflows from `skills/SKILL_ACTIVATION.md` and
  `skills/README.md`; update both when the skill system changes.
- Maintain the package architecture, component inventory, dependency registry,
  tests, and Graphify when ownership or relationships change.
- Follow `docs/engineering/REPOSITORY_HYGIENE.md` for ignore ownership,
  generated-artifact tracking, secret handling, and package distribution.
- Gallery examples use real public APIs and production styles, explicit
  localized labels and responsive, theme and state examples; update browser
  accessibility and visual coverage.
- CI installs from the frozen lockfile and runs `pnpm quality` with Playwright.
  Hooks must propagate failures; pre-push runs the full suite. Do not publish
  or deploy without authorization.

### Zero validation suppression policy

- Never suppress, ignore, hide, bypass or weaken mandatory validation findings.
- This prohibition applies to ESLint, TypeScript, dependency-cruiser, tests,
  coverage, Stylelint, formatting, package verification, documentation, skills,
  source comments, and all other quality gates.
- Never add inline ESLint or TypeScript directives, skipped tests, artificial
  imports, reduced thresholds, ignored dependencies, or failure-swallowing
  commands.
- Flat ESLint config must retain `noInlineConfig: true`, zero tolerated
  warnings, and unused inline configuration errors.
- Fix the underlying cause while preserving behavior. Report a genuine blocker
  instead of weakening a gate.
- Local instructions must never weaken this policy.

Canonical procedures: [quality gates](./docs/engineering/QUALITY_GATES.md),
[source documentation](./docs/engineering/SOURCE_CODE_DOCUMENTATION.md), and
[quality-gate-integrity](./skills/quality-gate-integrity/SKILL.md). Loading
primitive ownership and semantics are documented in
[asynchronous feedback](./docs/design/ASYNC_FEEDBACK.md).
