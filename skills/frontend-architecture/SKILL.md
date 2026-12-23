---
name: frontend-architecture
description: Maintain Nex UI package boundaries, module ownership, public exports, and dependency direction.
---

# Frontend architecture

## Activation

Use for package layout, module ownership, export maps, import changes, or
consumer/application boundary questions.

## Implementation

1. Read `AGENTS.md`, `docs/architecture/PACKAGE_ARCHITECTURE.md`,
   `COMPONENT_ARCHITECTURE.md`, and `DEPENDENCY_RULES.md`.
2. Trace the relevant imports from `src/index.ts` to source modules and check
   the component inventory before creating abstractions.
3. Keep generic UI, tokens, keyboard behavior, and adapter contracts in Nex UI.
   Keep domain models, records, product status mappings, API clients,
   translations, persistence, and workflows in the consuming application.
   Asynchronous state follows the
   [loading feedback contract](../../docs/design/ASYNC_FEEDBACK.md).
4. Route consumers through public package exports. Use `@/` for source imports.
   Preserve one-way dependencies and isolate vendor imports in an approved
   adapter.
5. Update dependency-cruiser, ESLint, package exports, docs, skills, tests, and
   Graphify together if a boundary changes.

## Validation

Run `pnpm lint:architecture`, `pnpm lint`, `pnpm typecheck`, relevant tests,
`pnpm build`, and `pnpm quality`. Verify the packed consumer for public export
changes.

## Remediation

For a cycle or forbidden dependency, identify the ownership mistake and move
the responsibility to its correct layer. Do not ignore a path or add a
consumer-specific escape hatch. If no clean direction exists, report the
verified conflict and alternatives before expanding the API.

## Definition of done

No product dependency enters Nex UI; imports resolve through documented
boundaries; architecture tests and consumer verification pass; documentation
describes the actual graph.
