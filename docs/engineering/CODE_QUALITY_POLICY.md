# Code quality policy

- Keep the strict TypeScript options in `tsconfig.json`; do not weaken compiler
  requirements to accommodate an implementation or dependency.
- Use absolute `@/` source imports and public package exports.
- Use meaningful predicate names and braces for control flow.
- Keep external UI libraries behind approved adapters.
- Use semantic tokens for colors and document public contracts.
- Preserve accessible names, keyboard behavior, reduced motion, and form
  semantics.
- Fix the underlying cause of every validation finding.

## Zero suppressions

Inline ESLint directives, inline configuration, TypeScript suppression
directives, test skips, ignored dependencies, failure-swallowing commands, and
reduced coverage thresholds are prohibited. Flat config keeps
`noInlineConfig: true`, reports unused directives as errors, and runs ESLint
with zero tolerated warnings. Independent comment and theme checks cover
files and properties that ESLint cannot establish alone.
