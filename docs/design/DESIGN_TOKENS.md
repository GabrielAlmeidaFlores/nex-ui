# Design tokens

The token hierarchy is primitive typography, spacing, dimensions, radii,
motion, elevation, focus, and z-index values, followed by semantic colors and
small component-level uses where required. Tokens live only in `src/tokens/`
and use the `--nex-` namespace.

Component CSS consumes semantic values such as
`--nex-color-surface`, `--nex-color-text-primary`,
`--nex-color-border`, and `--nex-color-focus-ring`. Component styles do not
contain literal colors. The token check parses CSS and verifies required
light/dark parity, defined references, cycles, and component color usage.

The visual identity is restrained and monochromatic by default. Success,
warning, danger, and information colors are reserved for semantic status
communication and have theme-specific foreground, background, and border
tokens.

Consumers customize approved semantic values through the typed
`ThemeConfiguration`. Runtime inputs are allowlisted and validated; arbitrary
CSS strings, unsupported keys, and executable values are rejected.
