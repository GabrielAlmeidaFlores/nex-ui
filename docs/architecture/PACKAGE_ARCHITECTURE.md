# Package architecture

Nex UI is an independent React 18 package. The package source, build,
lockfile, tests, docs, skills, hooks, and CI configuration live beside NexSignVault;
the source does not import NexSignVault or its private workspace packages.

The dependency direction is:

`consuming application -> @gabrielalmeidaflores/nex-ui public exports -> Nex UI internals -> approved adapters`

`src/index.ts` is the package API. `dist/` contains ESM, declarations, and
compiled CSS; declarations use package-relative paths, and package exports
block direct consumer imports into internal component folders. React and React
DOM are peers. Lucide React is a private
runtime dependency reached only through the Nex UI Icon contract.

The library uses CSS Modules for component styles and namespaced CSS custom
properties for tokens. The provider changes a theme attribute and approved
variables; ordinary components do not subscribe to React context. The current
popover remains in its theme scope rather than using a portal.

NexSignVault consumes a checked-in packed artifact, not source paths or a
cross-repository workspace. See
[local development](../distribution/LOCAL_DEVELOPMENT.md).

## Implemented and planned

Implemented: Button, IconButton, Icon, TextInput, Badge, Card, EmptyState,
Spinner, Skeleton, LoadingState, ProgressBar, CircularProgress, Popover,
ThemeProvider, ThemeScope, and ThemeSwitcher.

Planned according to actual product needs: generic Select/Combobox,
DatePicker/Calendar, DataTable, Toast/Alert, Tabs, and layout primitives.
NexSignVault's EnvelopeTable and business status mapping remain product-owned.
