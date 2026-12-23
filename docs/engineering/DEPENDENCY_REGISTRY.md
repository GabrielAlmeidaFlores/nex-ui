# Dependency registry

Every direct runtime, peer, and development dependency is listed below. Exact
versions and SPDX license identifiers were verified from installed package
metadata and cross-checked against `pnpm licenses list`. The package does not
re-export vendor-specific types.

| Package                       | Version   | Responsibility                         | License / import boundary                 |
| ----------------------------- | --------- | -------------------------------------- | ----------------------------------------- |
| `react`                       | `18.3.1`  | UI framework peer                      | MIT; application peer, externalized       |
| `react-dom`                   | `18.3.1`  | DOM renderer peer                      | MIT; application peer, externalized       |
| `lucide-react`                | `0.468.0` | SVG icon implementations               | ISC; only `src/adapters/icon-adapter.tsx` |
| `@typescript-eslint/parser`   | `8.77.0`  | Source comment parsing and ESLint AST  | MIT; quality tooling                      |
| `@axe-core/playwright`        | `4.10.2`  | Browser accessibility tests            | MPL-2.0; tests only                       |
| `@playwright/test`            | `1.66.1`  | Browser and screenshot tests           | Apache-2.0; tests only                    |
| `husky`                       | `9.1.7`   | Pre-commit and pre-push integration    | MIT; Git hooks only                       |
| `@testing-library/react`      | `16.3.3`  | Observable React component tests       | MIT; tests only                           |
| `@testing-library/user-event` | `14.6.1`  | User interaction simulation            | MIT; tests only                           |
| `@testing-library/jest-dom`   | `8.0.0`   | DOM assertions                         | MIT; tests only                           |
| `@types/node`                 | `24.19.5` | Node.js declaration types              | MIT; build and tests                      |
| `@types/react`                | `18.3.18` | React declaration types                | MIT; build and tests                      |
| `@types/react-dom`            | `18.3.5`  | React DOM declaration types            | MIT; build and tests                      |
| `@vitejs/plugin-react`        | `5.2.0`   | React transform for Vite               | MIT; build and gallery                    |
| `@vitest/coverage-v8`         | `5.1.2`   | V8 coverage provider                   | MIT; tests only                           |
| `@eslint/js`                  | `9.39.5`  | ESLint recommended rules               | MIT; quality tooling                      |
| `globals`                     | `17.15.1` | ESLint environment globals             | MIT; quality tooling                      |
| `jsdom`                       | `31.3.0`  | Browser-like unit-test environment     | MIT; tests only                           |
| `postcss`                     | `8.5.35`  | CSS token and comment parsing          | MIT; quality tooling                      |
| `parse5`                      | `8.1.1`   | HTML comment parsing                   | MIT; quality tooling                      |
| `typescript`                  | `5.9.3`   | Strict compile and declarations        | Apache-2.0; build tool                    |
| `typescript-eslint`           | `8.77.0`  | ESLint TypeScript parser/configuration | MIT; quality tooling                      |
| `eslint`                      | `9.39.5`  | Flat-config lint                       | MIT; quality tool                         |
| `vite`                        | `7.3.8`   | ESM/CSS package build and gallery      | MIT; build tool                           |
| `vitest`                      | `5.1.2`   | Unit and coverage runner               | MIT; tests only                           |
| `stylelint`                   | `18.2.0`  | CSS validation                         | MIT; quality tool                         |
| `dependency-cruiser`          | `18.9.1`  | Dependency boundary validation         | MIT; quality tool                         |
| `stylelint-config-standard`   | `41.1.0`  | Standard CSS lint rules                | MIT; quality tool                         |
| `prettier`                    | `3.10.3`  | Source and documentation formatting    | MIT; quality tool                         |

Other direct development dependencies provide the ESLint TypeScript parser and
plugin, React typings, Vite React integration, coverage provider, jsdom,
Prettier, and the standard Stylelint ruleset. Recheck exact transitive
versions/licenses whenever the lockfile changes. No other external UI
primitives are installed; Radix, React Aria, Floating UI, React DayPicker,
TanStack Table, Sonner, and dnd-kit are deferred because current consumers do
not require those capabilities yet.

The workspace pins Rollup `4.59.0` in `pnpm-workspace.yaml` to keep Vite's
transitive bundler at a version that includes the published security fixes.
After updating PostCSS, parse5, Rollup, Vite, and its React plugin, the full
`pnpm audit --registry=https://registry.npmjs.org` check reported no known
vulnerabilities and `pnpm quality` passed.
