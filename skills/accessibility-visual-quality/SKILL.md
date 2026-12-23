---
name: accessibility-visual-quality
description: Implement and verify accessible, responsive, theme-aware Nex UI interactions and visuals.
---

# Accessibility and visual quality

## Activation

Use when changing layout, styles, keyboard behavior, semantics, focus, motion,
responsive behavior, or a visual regression.

## Implementation

1. Read the component inventory and its ownership instructions. Inspect
   existing stories, both theme token sets, and browser tests.
2. Use native semantics first. Give interactive controls a localized accessible
   name; preserve keyboard operation, logical focus order, visible focus,
   selection/disabled state, and error relationships.
3. For dialogs, verify focus entry, containment, Escape behavior, backdrop
   behavior, and focus restoration. Keep current overlays inside their theme
   scope; a future portal requires explicit scope handling.
4. Respect reduced motion, zoom, touch-sized interaction targets, and narrow
   viewports. Maintain contrast in light and dark themes.
5. Add a focused semantic test and a Playwright/axe check for behavior that
   needs a real browser. Inspect screenshots before updating baselines.

## Validation

Run relevant component tests, Playwright, axe, and screenshots in light and
dark themes; verify responsive viewports, keyboard paths, and reduced motion.
Run `pnpm quality`.

## Remediation

Fix the semantic or interaction cause identified by manual and automated
testing. Do not add positive ARIA roles to conceal incorrect native semantics,
disable an axe rule, update a screenshot blindly, or weaken contrast and
viewport criteria.

## Definition of done

The interaction works with keyboard and assistive semantics, both themes and
target viewports are verified, and test evidence matches the shipped CSS.
