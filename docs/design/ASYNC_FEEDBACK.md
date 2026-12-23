# Asynchronous feedback

Nex UI owns generic visual and accessibility primitives. Consuming applications
own request state, retry policy, cancellation, business transitions, and
localized operation copy.

## Component contracts

- Use `Button.loading` and `IconButton.loading` for an action that is currently
  pending. The native control stays disabled and busy; `loadingLabel` gives the
  pending operation a localized status without replacing its accessible name.
- Use `LoadingState` for a standalone pending message. Its label is required
  and supplied by the consumer.
- Use `Skeleton` only when the corresponding content is not yet available.
  Keep previously loaded content visible during background refresh instead of
  replacing it with placeholders.
- Use `ProgressBar` without a value for indeterminate work. Use determinate
  progress components only when a measured value exists; do not fabricate
  percentages or imply completion.
- Use `Spinner` for a compact inline indicator. An unlabeled spinner is
  decorative; a labelled one exposes a status.

Loading animation uses the shared motion token and respects
`prefers-reduced-motion`. Component colors use semantic theme tokens in both
light and dark modes. Nex UI does not start requests, retry, debounce, or own
product translations.

## Verification

Every public loading primitive needs a gallery example and behavior tests for
its accessible semantics. Consumer workflows should additionally cover initial
loading, background refresh, terminal errors, duplicate-action prevention, and
preservation of available data.
