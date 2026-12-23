# Agent instruction governance

## Inheritance and ownership

The root `AGENTS.md` applies throughout this independent package. Before
editing a target, explicitly read the root and every existing `AGENTS.md` in
its ancestor directories, in order; discovery varies by coding agent and has
not been verified for every client. Local guidance can specialize but never
weaken its ancestors. Activate applicable workflows via the skill matrix.

The repository root and every independently maintained package/application
identified by a `package.json` require instructions. `src/modules`, if added,
and registered business module roots have one instruction file per immediate
module directory. The present repository has no such modules or nested packages. Other boundaries
are registered in `agents.config.json` with an architectural justification.
Directory creation alone does not establish a boundary.

For example, `src/components/actions/Button.tsx` inherits root, `src`, and
`src/components` instructions; an `actions/AGENTS.md` would be invalid unless
independently justified and registered. A new independent package with its
own manifest requires its own instructions even before registration.

## Maintenance and review

For a new directory, inspect its responsibility, ancestors, unique constraints
and canonical docs. Inherit by default; update the nearest owner if necessary.
Create a separate instruction file only for a meaningful independent boundary,
register specialized boundaries with a specific rationale, and run
`pnpm docs:check`. Update the registry when ownership changes; remove stale
entries after moving or retiring boundaries. Never register a directory merely
to silence a finding. Do not add instructions in generated output, caches,
vendored code or external dependencies; maintain guidance at the source owner.

Creating, registering, moving, consolidating or removing instructions and
changing inheritance or architectural rules requires semantic review: read
complete affected files, compare ancestor rules and canonical docs, preserve
valid unique instructions at the correct owner, update references, and verify
representative tasks. Automation cannot establish semantic completeness or
absence of duplication. Review whether local rules conflict with global policy.
Keep detailed engineering policy in canonical docs, workflows in `SKILL.md`,
and instructions concise and actionable. Both instruction and skill files are
limited to 200 physical lines.

## Enforcement

`pnpm docs:check` uses the existing governance validator and registry to check
required and allowed boundaries, package and registered module discovery,
stale registrations, justification, capitalization, nonempty content, local
documentation and skill links, generated placements, and line limits. External
dependency directories are not traversed or modified. The complete
`pnpm quality` command runs this check locally, in pre-push and in CI.
Validators enforce objective properties, not semantic quality. Fix findings
at their cause; no suppression or artificial registration is allowed.
