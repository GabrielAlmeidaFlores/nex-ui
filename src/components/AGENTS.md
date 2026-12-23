# Component ownership

- Components provide generic UI capabilities and must not contain NexSignVault
  entities, translations, API calls, persistence, or business status mappings.
- Prefer composition and native semantics over new abstractions or dependency
  wrappers.
- Keep public props owned by Nex UI; do not expose vendor types.
- Use semantic tokens, visible keyboard focus, and appropriate disabled,
  loading, invalid, and selected states.
- Every implemented public component needs gallery examples and observable
  behavior tests. See `skills/component-development/SKILL.md`.
- Design minimal typed, composable APIs; support controlled/uncontrolled state
  when applicable, responsive layouts, localized caller content, empty and
  error states, and light/dark themes. Test interaction and visual regressions.
- Actions preserve native form behavior, button type, keyboard and accessible
  names; icons go through the public icon API and adapter.
- Inputs preserve autofill, password managers, native attributes and mobile
  behavior; consumers own labels and validation copy, connected via ARIA.
- Generic status variants are token-backed; domain mappings belong to consumers.
- Feedback indicators must not announce decoration as status, require
  accessible progress labels for active work, and respect reduced motion.
- Overlays retain theme scope and require accessible names, Escape/outside
  dismissal, Tab containment and focus restoration; document any portal.
- Theme controls accept localized labels and test system, persistence and
  runtime changes. Test each applicable contract and state in the gallery.
