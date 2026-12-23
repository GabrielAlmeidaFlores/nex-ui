---
name: package-release-validation
description: Build, inspect, pack, and verify Nex UI through an independent consumer without publishing.
---

# Package release validation

## Activation

Use for build configuration, declaration output, package exports, tarball
contents, consumer installation, or release readiness.

## Implementation

1. Read package build and release docs plus `package.json`, TypeScript build
   config, Vite config, and verification scripts.
2. Build cleanly from source. Inspect ESM, declarations, CSS, export map,
   external peer dependencies, runtime imports, and package file allowlist.
3. Pack the actual output and inspect the resulting file list. Do not rely on
   source aliases, workspace links, or sibling paths in a consumer.
4. Install the artifact in a temporary standalone React consumer and compile,
   render, and load `@gabrielalmeidaflores/nex-ui/styles.css`. Verify theme
   resolution and component behavior through the installed package.
5. Keep publication separate. Before any future release, resolve scope
   ownership and licensing and obtain explicit authorization.

## Validation

Run `pnpm build`, `pnpm package:verify`, `pnpm verify:consumer`, then
`pnpm quality`. These checks validate the packed artifact but never publish it;
publication is isolated to the authorized GitHub Release workflow.

## Remediation

Fix missing exports, declarations, styles, dependencies, or tree-shaking at
the source/build boundary. Never ship a success-shaped fallback, add an
untracked consumer-only dependency, publish to test installation, or silence
package validation.

## Definition of done

The built tarball alone installs and works in a clean consumer, contains only
intended artifacts, and the full quality suite passes.
