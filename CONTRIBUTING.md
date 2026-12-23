# Contributing

Nex UI is developed independently from NexSignVault. Before opening a pull
request:

1. Use Node.js `>=24.18.0` and pnpm `12.18.0`.
2. Run `pnpm install --frozen-lockfile`.
3. Run `pnpm quality` and include the result in the pull request.
4. Update public API documentation, tests, and gallery examples when behavior
   or exported components change.

Pull requests must preserve the package boundary, accessibility behavior,
semantic theme tokens, and zero-suppression quality policy. Do not include
registry credentials or assign a project license without the owner's decision.

Release publication is performed only by the workflow triggered from a
published GitHub Release. See
[the release process](./docs/distribution/RELEASE_PROCESS.md).
