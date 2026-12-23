# Public API

The supported entry points are:

- `@gabrielalmeidaflores/nex-ui` for components, theme contracts, and
  preference hooks.
- `@gabrielalmeidaflores/nex-ui/styles.css` for the required token and
  component styles.

The current public components are `Button`, `IconButton`, `Icon`, `TextInput`,
`Badge`, `Card`, `EmptyState`, `Spinner`, `Skeleton`, `LoadingState`,
`ProgressBar`, `CircularProgress`, `Popover`, `ThemeProvider`, `ThemeScope`,
and `ThemeSwitcher`. Their TypeScript declarations are emitted from the build.
Internal adapters, focus hooks, and component files are not package exports.

Public properties are Nex UI-owned. Icons use `IconName` rather than Lucide
types. Status badges use generic variants; callers own domain-to-variant
mapping. Theme switcher labels are supplied by the consumer.

Loading labels are supplied by consumers so applications can localize them.
Use `Button.loading` and `IconButton.loading` for pending actions, `LoadingState`
for a labelled status message, and `Skeleton` only when content is not yet
available. Use `ProgressBar` or `CircularProgress` when a measured progress
value is available; leave `ProgressBar.value` unset for indeterminate work.
Decorative indicators do not own product copy or request state.

Consumers must import the stylesheet and place components under a
`ThemeProvider` when they need preference controls. See the [README](../../README.md)
for minimal usage and [theme architecture](../design/THEME_ARCHITECTURE.md)
for preference behavior.
