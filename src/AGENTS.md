# Source architecture

- Keep package implementation under `src/` and expose supported APIs only from
  `index.ts`.
- Preserve one-way dependencies: components may use Nex UI tokens, hooks, and
  approved adapters; adapters must not depend on consuming applications.
- Use semantic custom properties for colors and keep theme resolution out of
  component rendering.
- Document exported declarations and public properties with English
  JSDoc/TSDoc; no standalone implementation comments are allowed.
- Add focused tests and gallery examples for every public component.
- Follow `skills/frontend-architecture/SKILL.md`,
  `skills/component-development/SKILL.md`, and
  `skills/design-system/SKILL.md` when relevant.
- Accessibility mechanisms preserve focus restoration, containment, keyboard
  behavior, reduced motion and announcements; test keyboard and browser behavior
  and do not rely solely on automated checks.
- Adapters isolate external implementations and vendor types; update the
  dependency registry and add contract and architecture tests.
- Providers separate preference, system resolution, storage and visual CSS;
  avoid browser access at module load, report storage failures through the
  documented callback, and test SSR, cleanup and failures.
- Themes validate customization against the allowlist, not arbitrary CSS or
  JavaScript; preserve light/dark parity, precedence and scope isolation.
- Tokens are canonical, namespaced, complete in both modes and documented;
  run `pnpm check:theme` after changes.
- Showcase examples use public exports, realistic consumer composition and
  explicit labels; update browser accessibility and visual coverage.
