# Package build

`pnpm build` first clears only its generated `dist/` output, then emits ESM at
`dist/index.js`, public type declarations under `dist/types/`, and
component/token CSS at `dist/styles.css`. The Vite build preserves the
declarations generated immediately before it; a build-time AST rewrite
converts source-only aliases in declaration module specifiers to portable
package-relative paths and omits the source CSS side-effect declaration.
React and
React DOM remain external peer dependencies; Lucide is a declared runtime
dependency and is tree-shaken through the approved icon adapter.

The package export map exposes only the root API and stylesheet. The npm
allowlist includes `dist/` only, and the package verifier inspects the actual
pack list for required and unintended files.

Build output is not treated as source for comment or duplication validation.
It is checked for package contents, unresolved imports, exports, size, and
consumer installation.
