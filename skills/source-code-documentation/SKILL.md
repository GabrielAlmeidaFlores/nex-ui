---
name: source-code-documentation
description: Maintain meaningful public API JSDoc/TSDoc and enforce documentation-only source comments.
---

# Source code documentation

## Activation

Use when adding/changing a public API, updating documentation, or addressing a
source-comment violation.

## Implementation

1. Read `AGENTS.md` and `docs/engineering/SOURCE_CODE_DOCUMENTATION.md`; inspect
   ESLint's public-documentation rule and independent comment scanner.
2. Document exported functions, components, hooks, classes, interfaces, type
   aliases, meaningful constants, and public properties with accurate English
   JSDoc/TSDoc.
3. Explain API purpose, parameters, return values, errors, side effects,
   constraints, accessibility, and controlled/uncontrolled semantics only when
   meaningful. Avoid restating syntax or obvious implementation.
4. Remove standalone implementation comments, line/block comments, CSS/HTML/
   shell comments, and all lint/type directives. Make the implementation
   self-explanatory or move durable guidance into Markdown documentation.
5. Inspect actual parser-reported comments, including ignored/generated input
   scope. Keep documentation examples outside source comment nodes.

## Validation

Run the focused ESLint rule tests, `pnpm lint`, and
`pnpm check:source-comments`; run `pnpm docs:check` after docs or skill edits.

## Remediation

For missing API documentation, write accurate documentation at the public
declaration. For an implementation comment, improve naming or extract
canonical Markdown documentation. Never use an ESLint directive, broad
suppression, or scanner exclusion.

## Definition of done

Public contracts are documented, source comments are documentation-only, and
both ESLint and the independent comment scanner pass.
