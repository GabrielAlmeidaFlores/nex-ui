# Quality tooling

- Keep scripts focused on repository-wide checks that source-level ESLint or
  Stylelint cannot enforce.
- Parse actual source comments; do not use substring scans that confuse strings
  or documentation with comments.
- Emit actionable paths and exit nonzero on any finding. Never swallow errors.
- Build cleanup may remove only the package's generated `dist/` output.
- Add positive and negative tests for custom validators.
