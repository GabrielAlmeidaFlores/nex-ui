---
name: design-system
description: Evolve Nex UI semantic tokens, theme preference behavior, visual identity, and validated customization.
---

# Design system

## Activation

Use for tokens, theme resolution, component colors, density, customization,
initial rendering, or nested theme scopes.

## Implementation

1. Read `docs/design/DESIGN_TOKENS.md`, `THEME_ARCHITECTURE.md`,
   `THEME_CUSTOMIZATION.md`, and the `src/tokens/` and `src/themes/` ownership
   instructions.
2. Keep primitive values separate from semantic colors. Add or rename a
   semantic token in both light and dark themes and consume it in component
   CSS; do not hardcode a component color.
3. Preserve the preference/resolution distinction: controlled `mode`, then
   `initialMode`, persisted user choice, `defaultMode`, and system resolution
   only when the selected preference is `system`.
4. Keep theme input typed, allowlisted, validated, and application-supplied.
   Never add arbitrary CSS injection or NexSignVault/workspace lookups.
5. Keep provider storage behind its adapter. Preserve SSR-safe module loading,
   listener cleanup, explicit storage error reporting, and nested scope
   isolation.
6. Preserve visual focus, contrast, semantic states, reduced motion, and
   existing component behavior. Update docs and the gallery.

## Validation

Run `pnpm check:theme`, theme tests, `pnpm lint:styles`, relevant browser
accessibility and screenshots in both themes, then `pnpm quality`.

## Remediation

For a missing or invalid token, correct the semantic contract and all actual
consumers. For a preference mismatch, add a behavior test for precedence,
storage, system change, or scope before changing logic. Never weaken the token
validator or use a literal color to bypass it.

## Definition of done

Light/dark tokens are complete, references resolve, component colors are
semantic, the theme contract and consumer customization are documented, and
automated and visual checks pass.
