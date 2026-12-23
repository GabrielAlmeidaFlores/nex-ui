# Independent project development

Nex UI and NexSignVault are independent repositories. NexSignVault consumes a
versioned `@gabrielalmeidaflores/nex-ui` release from GitHub Packages; it does
not use sibling source paths or a cross-repository workspace.

For a local Nex UI change, run `pnpm quality` and `pnpm verify:consumer` in
`nex-ui`. The consumer check packs the current build into a temporary,
standalone React app and removes that temporary artifact after verification.
To test a consumer change against a released version, authenticate to GitHub
Packages with a user-level token that has only `read:packages`, then install
NexSignVault from its frozen lockfile.

Do not copy tarballs into the NexSignVault repository or commit local registry
credentials. Publish an updated dependency only after a Nex UI release has
passed package and consumer verification.
