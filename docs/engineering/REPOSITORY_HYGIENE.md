# Repository hygiene and Git ignore policy

## Ownership

The root `.gitignore` owns Nex UI's project-wide exclusions. Add nested ignore
files only for distinct local artifacts, and avoid duplicating root rules.
Keep shared project configuration, source code, docs, skills, CI workflows,
and Husky hook source eligible for version control.

## Generated files and package distribution

Ignore installed dependencies, local package-manager state, TypeScript build
metadata, the generated root `dist/`, coverage, and Playwright reports.
Preserve `package.json`, `pnpm-lock.yaml`, and `pnpm-workspace.yaml` for
reproducible installs.

The package manifest's `files` allowlist controls npm tarball contents;
`.gitignore` controls Git tracking and is not a substitute for package
verification. Keep source, public interfaces, design tokens, themes, styles,
component tests, Storybook source, and release documentation. Preserve visual
regression baselines under `tests/e2e/*-snapshots/`; never add broad image or
snapshot exclusions.

## Environment and credentials

Keep `.env`, local environment secrets, private keys, and private certificate
bundles out of Git. Preserve sanitized `.env.example` and `.env.template`
files. The project `.npmrc` is shared package-manager configuration and must
remain credential-free; use user-level npm configuration or environment
variables for registry authentication.

## Graphify and agent knowledge

Keep Graphify's generated graph, report, visualization, manifest, labels, and
root marker eligible for version control because their shared-tracking policy
is not established. Ignore only confirmed transient caches and pending label
state under `graphify-out/`. Never add a blanket directory exclusion without
verifying Git history and the current workflow. Keep Graphify configuration,
`AGENTS.md`, skills, and curated architecture documentation outside the
generated output directory. The generated directory is excluded from
Prettier, not Git, because its contents are tool output rather than
hand-authored source.

## Reviewing ignore changes

Inspect actual build, test, and package configuration before adding patterns.
Use `git check-ignore -v --no-index <path>` for positive and negative probes,
then inspect `git status --short --ignored` and
`git ls-files -ci --exclude-standard`. Preserve source, tests, snapshot
baselines, contracts, configuration, docs, hooks, and skills. Never use ignore
rules to conceal failing checks or remove files from tracking; do not untrack
or delete existing files without verifying their ownership and purpose.
