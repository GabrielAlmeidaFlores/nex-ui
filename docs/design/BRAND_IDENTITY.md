# Nex UI brand identity

## Selected direction

Nex UI uses a modular **N** assembled from three separate geometric strokes.
The gaps express composition from reusable parts; the mark is distinct from
NexSignVault's continuous N. Both keep a neutral, high-contrast visual language
that works with the existing semantic design tokens and either theme.

The logo brands the documentation and standalone gallery. It is not part of
the reusable component runtime and does not change consumer branding.

## Concept review

Scores are a comparative design review from 1 (weak) to 5 (strong), not a
trademark or market-availability search.

| Concept                | Simplicity | Originality | Recall | Balance | 16 px | Monochrome | Light/dark | System fit | Nex relation | Decision                                                      |
| ---------------------- | ---------: | ----------: | -----: | ------: | ----: | ---------: | ---------: | ---------: | -----------: | ------------------------------------------------------------- |
| Three-stroke modular N |          4 |           4 |      4 |       4 |     4 |          5 |          5 |          5 |            5 | Selected: connects a clear N silhouette with composable parts |
| Four-cell tile         |          5 |           2 |      2 |       5 |     5 |          5 |          5 |          5 |            3 | Rejected: reads as a generic grid or dashboard                |
| Open brackets and dot  |          3 |           3 |      3 |       4 |     3 |          5 |          5 |          4 |            2 | Rejected: suggests a code editor more than a component system |

## Usage rules

- Use the exact wordmark **Nex UI**; keep the space between the words.
- Keep the logo monochrome: `#18181b` on light surfaces and `#fafafa` on dark
  surfaces. Theme and consumer colors remain governed by the public semantic
  token contract.
- Use a logo variant matching the resolved theme. Do not rely on the operating
  system preference when the gallery's selected theme differs.
- Keep at least 4 px of clear space around the 24 px symbol. Do not stretch,
  rotate, crop, outline, add a shadow, or recolor individual strokes.
- The standalone symbol is designed for 16–256 px. Prefer the horizontal
  wordmark at 100 px or wider; use the stacked version for narrow layouts.
- The logo uses system font fallbacks only; do not add a remote font.

## Assets

The standalone gallery assets are in
[`storybook/public/branding/`](../../storybook/public/branding/):

| Asset                                                                  | Intended use                |
| ---------------------------------------------------------------------- | --------------------------- |
| `nex-ui-symbol-light.svg` / `nex-ui-symbol-dark.svg`                   | Gallery favicon and symbol  |
| `nex-ui-logo-horizontal-light.svg` / `nex-ui-logo-horizontal-dark.svg` | Gallery header and readmes  |
| `nex-ui-logo-stacked-light.svg` / `nex-ui-logo-stacked-dark.svg`       | Compact or centered layouts |

These are documentation assets; they are not added to the packed runtime
package. The component gallery selects the logo from the resolved Nex UI theme.

## Package boundaries

Nex UI remains independently buildable. Its runtime components stay generic,
the library does not import NexSignVault, and consumers continue to own their
application names and logos. See the [package architecture](../architecture/PACKAGE_ARCHITECTURE.md)
and [design tokens](./DESIGN_TOKENS.md).

No license has been assigned to this project.
