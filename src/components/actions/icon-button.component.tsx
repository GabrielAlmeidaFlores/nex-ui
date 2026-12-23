import { Button } from "@/components/actions/button.component.js";
import type { ButtonProps } from "@/components/actions/button.types.js";
import { Icon } from "@/components/actions/icon.js";
import type { IconName } from "@/adapters/icon-adapter.js";

/**
 * Properties for an icon-only button with a required accessible name.
 */
export interface IconButtonProps extends Omit<ButtonProps, "children"> {
  /** Icon selected through the Nex UI-owned icon interface. */
  readonly icon: IconName;
  /** Accessible name describing the action. */
  readonly label: string;
}

/**
 * Renders a compact button whose icon is decorative and action is labelled.
 *
 * @param props - Accessible label, icon, and native button options.
 * @returns A Nex UI Button containing the requested icon.
 */
export function IconButton({
  icon,
  label,
  size = "icon",
  ...props
}: IconButtonProps) {
  return (
    <Button {...props} aria-label={label} size={size} variant="ghost">
      <Icon name={icon} />
    </Button>
  );
}
