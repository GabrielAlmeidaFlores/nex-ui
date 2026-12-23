# Source code documentation

Document exported functions, components, hooks, classes, interfaces, type
aliases, meaningful constants, and public interface properties using accurate
English JSDoc/TSDoc. Explain responsibilities and relevant parameters,
returns, errors, side effects, constraints, accessibility behavior, and
controlled/uncontrolled semantics without narrating obvious implementation.

The custom `nex-ui/require-export-documentation` rule requires documentation
for exported declarations and properties in public interfaces. JSDoc/TSDoc is
the only permitted source comment form. Standalone line, block, CSS, HTML, and
shell comments are prohibited.

Run `pnpm lint` and `pnpm check:source-comments` after documentation or source
changes. The latter parses actual source comments, including files outside
normal ESLint execution.
