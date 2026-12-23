# Test ownership

- Verify observable public contracts and user interaction rather than private
  implementation details.
- Do not skip tests, relax coverage thresholds, or conceal failures.
- Keep component, theme, source-scanner, and architecture tests focused.
- Use browser tests for real CSS, responsive behavior, accessibility, and
  screenshot verification.
- Keep browser viewport, theme, data and motion deterministic; run axe in
  both themes and inspect screenshots before accepting baselines.
