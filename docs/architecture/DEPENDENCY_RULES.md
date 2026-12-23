# Dependency rules

- Nex UI must not import `@nexsignvault/*`, NexSignVault source, domain models, translations,
  API clients, application state, or mock services.
- Consumers use only `@gabrielalmeidaflores/nex-ui` and
  `@gabrielalmeidaflores/nex-ui/styles.css`.
- Lucide React imports are allowed only in
  `src/adapters/icon-adapter.tsx`; public components use `IconName`.
- React and React DOM are peer dependencies and are externalized from the
  package bundle.
- Application branding is supplied through validated semantic theme values;
  Nex UI does not fetch tenant or workspace configuration.
- Keep cycles, unresolved imports, and undocumented third-party dependencies
  as fatal findings.

ESLint enforces import and comment boundaries; dependency-cruiser enforces
package architecture; `pnpm check:theme` enforces color-token usage.
