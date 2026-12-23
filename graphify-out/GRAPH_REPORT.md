# Graph Report - nex-ui  (2026-12-23)

## Corpus Check
- 141 files · ~29,154 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 661 nodes · 1026 edges · 68 communities (31 shown, 37 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a3dfbbb1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- index.ts
- index.ts
- compilerOptions
- scripts
- Quality gate integrity
- quality.yml
- devDependencies
- eslint.config.mjs
- package.json
- Component development
- README.md
- check-source-comments.mjs
- with
- updates
- check-governance.mjs
- SKILL_ACTIVATION.md
- skills/README.md
- Nex UI engineering instructions
- Accessibility and visual quality
- PULL_REQUEST_TEMPLATE.md
- External library integration
- Frontend architecture
- Package release validation
- repository
- Source code documentation
- @playwright/test
- pnpm-workspace.yaml
- react-dom
- Changelog
- Code quality policy
- docs/AGENTS.md
- button.component.tsx
- prettier@3.10.3
- stylelint-config-standard@41.1.0
- PACKAGE_BUILD.md
- analyze
- dependency-cruiser@18.9.1
- DEPENDENCY_REGISTRY.md
- jsdom@31.3.0
- Repository hygiene and Git ignore policy
- SECURITY.md
- parse5
- stylelint@18.2.0
- @testing-library/user-event
- @vitest/coverage-v8@5.1.2
- scripts/AGENTS.md
- skills/AGENTS.md
- src/AGENTS.md
- components/AGENTS.md
- tests/AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 34 edges
2. `scripts` - 20 edges
3. `react` - 18 edges
4. `vitest` - 18 edges
5. `ThemeProvider()` - 13 edges
6. `parseThemeConfiguration()` - 13 edges
7. `@testing-library/react` - 11 edges
8. `IconName` - 11 edges
9. `Icon()` - 11 edges
10. `useTheme()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Public API` --references--> `IconName`  [INFERRED]
  docs/architecture/PUBLIC_API.md → src/adapters/icon-adapter.tsx
- `Design tokens` --references--> `ThemeConfiguration`  [INFERRED]
  docs/design/DESIGN_TOKENS.md → src/themes/theme-config.ts
- `Dependency rules` --references--> `IconName`  [INFERRED]
  docs/architecture/DEPENDENCY_RULES.md → src/adapters/icon-adapter.tsx
- `Theme customization` --references--> `ThemeConfiguration`  [INFERRED]
  docs/design/THEME_CUSTOMIZATION.md → src/themes/theme-config.ts
- `Theme architecture` --references--> `applyInitialTheme()`  [INFERRED]
  docs/design/THEME_ARCHITECTURE.md → src/providers/theme-provider.tsx

## Import Cycles
- None detected.

## Communities (68 total, 37 thin omitted)

### Community 0 - "index.ts"
Cohesion: 0.07
Nodes (48): Theme architecture, Theme customization, themeIcons, ThemeSwitcher(), ThemeSwitcherLabels, ThemeSwitcherProps, labels, ThemeSummary() (+40 more)

### Community 1 - "index.ts"
Cohesion: 0.06
Nodes (31): react, @testing-library/react, vitest, focusableSelector, useDialogFocus(), Button(), IconButton(), Badge() (+23 more)

### Community 2 - "compilerOptions"
Cohesion: 0.04
Nodes (45): compilerOptions, declaration, emitDeclarationOnly, noEmit, outDir, rootDir, types, extends (+37 more)

### Community 3 - "scripts"
Cohesion: 0.10
Nodes (20): scripts, build, check:source-comments, check:theme, clean:build, dev, docs:check, format:check (+12 more)

### Community 4 - "Quality gate integrity"
Cohesion: 0.33
Nodes (6): Activation, Definition of done, Implementation, Quality gate integrity, Remediation, Validation

### Community 5 - "quality.yml"
Cohesion: 0.12
Nodes (16): jobs, quality, name, on, pull_request, push, permissions, contents (+8 more)

### Community 6 - "devDependencies"
Cohesion: 0.11
Nodes (18): devDependencies, husky@9.1.7, postcss@8.5.35, react@18.3.1, @testing-library/jest-dom@8.0.0, @testing-library/react@16.3.3, @types/node@24.19.5, @types/react@18.3.18 (+10 more)

### Community 7 - "eslint.config.mjs"
Cohesion: 0.15
Nodes (12): eslint@9.39.5, @eslint/js@9.39.5, globals@17.15.1, typescript-eslint@8.77.0, @typescript-eslint/parser@8.77.0, eslint, @eslint/js, globals (+4 more)

### Community 8 - "package.json"
Cohesion: 0.11
Nodes (19): bugs, url, dependencies, lucide-react@0.468.0, description, engines, node, exports (+11 more)

### Community 9 - "Component development"
Cohesion: 0.22
Nodes (7): Component architecture, Activation, Component development, Definition of done, Implementation, Remediation, Validation

### Community 10 - "README.md"
Cohesion: 0.06
Nodes (25): Contributing, Implemented and planned, Package architecture, Public API, Current public catalog, Nex UI capability inventory, Readiness and verification gaps, Required capabilities not supplied as public generic APIs (+17 more)

### Community 11 - "check-source-comments.mjs"
Cohesion: 0.06
Nodes (41): vite@7.3.8, @vitejs/plugin-react@5.2.0, vite, @vitejs/plugin-react, collectComments(), collectHtmlComments(), collectShellComments(), getShellQuoteState() (+33 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): NODE_AUTH_TOKEN, jobs, publish, verify, name, on, release, permissions (+19 more)

### Community 13 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 14 - "check-governance.mjs"
Cohesion: 0.16
Nodes (16): directoryExists(), externalDirectories, fileExists(), findGovernanceFiles(), generatedDirectories, inspectGovernance(), instructionReferences(), requiredDocumentation (+8 more)

### Community 16 - "SKILL_ACTIVATION.md"
Cohesion: 0.29
Nodes (6): Activation, Component testing, Definition of done, Implementation, Remediation, Validation

### Community 17 - "skills/README.md"
Cohesion: 0.22
Nodes (7): Activation, Definition of done, Design system, Implementation, Remediation, Validation, Skill activation matrix

### Community 19 - "Nex UI engineering instructions"
Cohesion: 0.22
Nodes (6): Implementation and documentation, Nex UI engineering instructions, Purpose and architecture, Validation and governance, Zero validation suppression policy, Source code documentation

### Community 21 - "Accessibility and visual quality"
Cohesion: 0.29
Nodes (6): Accessibility and visual quality, Activation, Definition of done, Implementation, Remediation, Validation

### Community 22 - "PULL_REQUEST_TEMPLATE.md"
Cohesion: 0.50
Nodes (3): Change, Release impact, Verification

### Community 23 - "External library integration"
Cohesion: 0.29
Nodes (6): Activation, Definition of done, External library integration, Implementation, Remediation, Validation

### Community 24 - "Frontend architecture"
Cohesion: 0.18
Nodes (9): Asynchronous feedback, Component contracts, Verification, Activation, Definition of done, Frontend architecture, Implementation, Remediation (+1 more)

### Community 25 - "Package release validation"
Cohesion: 0.22
Nodes (7): Activation, Definition of done, Implementation, Package release validation, Remediation, Validation, Nex UI skill catalog

### Community 26 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 27 - "Source code documentation"
Cohesion: 0.29
Nodes (6): Activation, Definition of done, Implementation, Remediation, Source code documentation, Validation

### Community 28 - "@playwright/test"
Cohesion: 0.33
Nodes (4): @axe-core/playwright@4.10.2, @playwright/test@1.66.1, @axe-core/playwright, @playwright/test

### Community 29 - "pnpm-workspace.yaml"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, overrides, rollup, packages

### Community 30 - "react-dom"
Cohesion: 0.40
Nodes (5): react-dom@18.3.1, peerDependencies, react@^18.3.1, react-dom@^18.3.1, react-dom

### Community 34 - "button.component.tsx"
Cohesion: 0.14
Nodes (17): Dependency rules, iconComponents, IconName, IconRenderAttributes, renderIcon(), buttonSizes, buttonVariants, loadingIndicatorSizes (+9 more)

### Community 38 - "analyze"
Cohesion: 0.10
Nodes (20): name, permissions, runs-on, steps, jobs, analyze, name, on (+12 more)

### Community 42 - "Repository hygiene and Git ignore policy"
Cohesion: 0.08
Nodes (22): Agent instruction governance, Enforcement, Inheritance and ownership, Maintenance and review, Environment and credentials, Generated files and package distribution, Graphify and agent knowledge, Ownership (+14 more)

## Knowledge Gaps
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Theme architecture` connect `index.ts` to `README.md`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06923361717882266 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `index.ts` to `index.ts`, `devDependencies`, `eslint.config.mjs`, `package.json`, `check-source-comments.mjs`, `check-governance.mjs`, `button.component.tsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05727644652250146 - nodes in this community are weakly interconnected._
- **Why does `react` connect `index.ts` to `index.ts`, `devDependencies`, `package.json`, `react-dom`, `button.component.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.0425531914893617 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._