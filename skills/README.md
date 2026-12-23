# Nex UI skill catalog

Use the activation matrix to select a workflow. Skills are concise operational
procedures; canonical implementation contracts remain in `docs/`.

| Skill                                                                       | Activate for                                                            |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [Frontend architecture](./frontend-architecture/SKILL.md)                   | Package boundaries, source ownership, imports, and dependency direction |
| [Component development](./component-development/SKILL.md)                   | New or changed public React components                                  |
| [Design system](./design-system/SKILL.md)                                   | Semantic tokens, themes, customization, and visual-system changes       |
| [External library integration](./external-library-integration/SKILL.md)     | Adding or changing a runtime or development dependency                  |
| [Accessibility and visual quality](./accessibility-visual-quality/SKILL.md) | Keyboard, assistive technology, responsive, or visual changes           |
| [Component testing](./component-testing/SKILL.md)                           | Unit, browser, accessibility, theme, and screenshot tests               |
| [Package release validation](./package-release-validation/SKILL.md)         | Build, tarball, isolated consumer, or future release readiness          |
| [Quality gate integrity](./quality-gate-integrity/SKILL.md)                 | Lint/test/CI failures or quality configuration changes                  |
| [Source documentation](./source-code-documentation/SKILL.md)                | Public API documentation and source comment compliance                  |
| [Project compliance audit](./project-compliance-audit/SKILL.md)             | Comprehensive Nex UI architecture and engineering audits                |
| [Agent and Graphify maintenance](./agent-graphify-maintenance/SKILL.md)     | AGENTS.md, skill catalog, and Graphify updates                          |

Run `pnpm docs:check` after changing this catalog, activation matrix, skills,
or agent instructions. `pnpm format:check` also validates their formatting.
Every skill is limited to 200 physical lines.
