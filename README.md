# Nex UI

<picture>
  <source
    media="(prefers-color-scheme: dark)"
    srcset="./storybook/public/branding/nex-ui-logo-horizontal-dark.svg"
  />
  <img
    src="./storybook/public/branding/nex-ui-logo-horizontal-light.svg"
    alt="Nex UI"
    width="106"
    height="32"
  />
</picture>

[![Quality](https://github.com/GabrielAlmeidaFlores/nex-ui/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/GabrielAlmeidaFlores/nex-ui/actions/workflows/quality.yml)

Nex UI is an independently buildable React component library for reusable
visual primitives, accessible interaction behavior, semantic design tokens,
and light/dark/system themes. It does not depend on NexSignVault.

## Component gallery

The gallery runs independently and displays the actual public package
components. These screenshots are from the gallery with its theme selector.

| Light · desktop                                                                                     | Dark · desktop                                                                                    |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| ![Nex UI component gallery in the light desktop theme](./docs/screenshots/nex-ui-light-desktop.png) | ![Nex UI component gallery in the dark desktop theme](./docs/screenshots/nex-ui-dark-desktop.png) |

| Light · mobile                                                                                    | Dark · mobile                                                                                   |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| ![Nex UI component gallery in the light mobile theme](./docs/screenshots/nex-ui-light-mobile.png) | ![Nex UI component gallery in the dark mobile theme](./docs/screenshots/nex-ui-dark-mobile.png) |

## Public components

Implemented: `Button`, `IconButton`, `Icon`, `TextInput`, `Badge`, `Card`,
`EmptyState`, `Spinner`, `Skeleton`, `LoadingState`, `ProgressBar`,
`CircularProgress`, `Popover`, `ThemeProvider`, `ThemeScope`, and
`ThemeSwitcher`.

Generic `Select`/`Combobox`, `DatePicker`/`Calendar`, `DataTable`,
`Toast`/`Alert`, `Tabs`, and layout primitives are planned, not implemented.
See the [component inventory](./docs/design/COMPONENT_INVENTORY.md) for current
status.

## Development

Requirements: Node.js `>=24.18.0` and pnpm `12.18.0`.

```sh
pnpm install --frozen-lockfile
pnpm quality
pnpm storybook
```

The package emits ESM, TypeScript declarations, and `dist/styles.css`.
Consumers use the public package entry point:

```tsx
import { Button, ThemeProvider } from "@gabrielalmeidaflores/nex-ui";
import "@gabrielalmeidaflores/nex-ui/styles.css";

function App() {
  return (
    <ThemeProvider defaultMode="system">
      <Button>Continue</Button>
    </ThemeProvider>
  );
}
```

The package identity is `@gabrielalmeidaflores/nex-ui` version `0.1.0`,
configured for GitHub Packages. After its first GitHub Release, install
versions from the registry. GitHub Packages requires authentication for npm
installs, including public packages. Configure the scope and a user-level
classic token with only the `read:packages` permission:

```ini
@gabrielalmeidaflores:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GH_PACKAGES_READ_TOKEN}
```

Set `GH_PACKAGES_READ_TOKEN` in your local shell, then install a specific
version:

```sh
npm install @gabrielalmeidaflores/nex-ui@0.1.0
```

Do not put the token in a project `.npmrc`, commit it, or use a token with
unnecessary repository permissions. For release and independent consumer
validation, see [release process](./docs/distribution/RELEASE_PROCESS.md) and
[local development](./docs/distribution/LOCAL_DEVELOPMENT.md).
For validated theme customization, see the
[theme architecture](./docs/design/THEME_ARCHITECTURE.md).

## Design and architecture

- [Brand identity and logo usage](./docs/design/BRAND_IDENTITY.md)
- [Design tokens](./docs/design/DESIGN_TOKENS.md)
- [Package architecture](./docs/architecture/PACKAGE_ARCHITECTURE.md)
- [Quality gates](./docs/engineering/QUALITY_GATES.md)
- [Agent instruction governance](./docs/engineering/AGENT_INSTRUCTION_GOVERNANCE.md)

The brand assets live only in the standalone gallery and documentation. They
are not included in the reusable runtime package. No license has been assigned
to this project.
