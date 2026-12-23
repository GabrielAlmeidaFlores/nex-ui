# Component architecture

Components are grouped by responsibility under `src/components/`: actions,
inputs, data display, feedback, overlays, and theme controls. Accessibility
mechanisms live under `src/accessibility/`; theme contracts and token
application live under `src/themes/` and `src/providers/`.

Product-specific form validation, records, translation keys, API calls,
navigation, and business status mapping belong to consuming applications.
Generic components accept caller-owned text and callbacks and do not know
about NexSignVault.

Before adding a component, inspect the inventory and gallery, check whether
composition meets the requirement, and add an API only for a distinct reusable
responsibility. Every implemented public component requires a story, focused
behavior tests, and theme/accessibility coverage appropriate to its behavior.

See the [component inventory](../design/COMPONENT_INVENTORY.md) and
[reuse-first skill](../../skills/component-development/SKILL.md).
