---
name: external-library-integration
description: Evaluate, approve, isolate, license-check, and validate external packages used by Nex UI.
---

# External library integration

## Activation

Use before adding, replacing, or materially updating any direct dependency.

## Implementation

1. Read `docs/architecture/DEPENDENCY_RULES.md` and
   `docs/engineering/DEPENDENCY_REGISTRY.md`; inspect package ownership,
   current lockfile, bundle, and actual consumer needs.
2. Prefer native platform or existing Nex UI capabilities. Compare alternatives
   for accessibility, SSR behavior, maintenance, React peer compatibility,
   tree-shaking, bundle cost, API stability, transitive risk, and overlap.
3. Verify exact direct and transitive licenses from package metadata and
   authoritative package sources. Do not infer the package's own license or
   ownership from dependency licenses.
4. Add only a necessary package; pin consistently with the repository and
   update the frozen lockfile. Runtime UI dependencies must be routed through a
   Nex UI-owned adapter and must not leak vendor types.
5. Add architecture rules and tests for the allowed import boundary. Record
   version, purpose, license, exact allowed import path, and replacement
   implications in the dependency registry.

## Validation

Run install with a frozen lockfile, architecture and lint checks, unit and
browser tests, production build, package verification, bundle inspection, and
the isolated packed consumer. Run `pnpm quality`.

## Remediation

If licensing is unclear or incompatible, stop integration and report the
verified uncertainty. Do not invent ownership, change project licensing,
misstate metadata, or hide transitive dependencies. If the dependency breaks
quality, resolve the underlying incompatibility or select a suitable
alternative without weakening gates.

## Definition of done

The package is justified, license-reviewed, narrowly isolated, documented,
tested, and absent from disallowed import sites; the lockfile and full quality
checks pass.
