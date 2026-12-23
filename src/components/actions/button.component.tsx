import { useId } from "react";

import styles from "@/components/actions/button.module.css";
import { Spinner } from "@/components/feedback/spinner.component.js";
import type {
  ButtonProps,
  ButtonSize,
  ButtonVariant,
} from "@/components/actions/button.types.js";

const buttonVariants = {
  destructive: styles.destructive,
  ghost: styles.ghost,
  outline: styles.outline,
  primary: styles.primary,
  secondary: styles.secondary,
} satisfies Record<ButtonVariant, string>;

const buttonSizes = {
  icon: styles.icon,
  lg: styles.lg,
  md: styles.md,
  sm: styles.sm,
} satisfies Record<ButtonSize, string>;

const loadingIndicatorSizes = {
  icon: 16,
  lg: 18,
  md: 16,
  sm: 12,
} satisfies Record<ButtonSize, number>;

/**
 * Renders an accessible native button with shared Nex UI variants and sizes.
 *
 * @remarks
 * It defaults to `type="button"`, supports controlled native behavior, and
 * prevents activation while loading. Theme colors come from semantic tokens.
 *
 * @param props - Native button attributes and Nex UI visual states.
 * @returns A styled native button.
 */
export function Button({
  children,
  className = "",
  disabled = false,
  loading = false,
  loadingLabel,
  size = "md",
  type = "button",
  variant = "primary",
  ...buttonAttributes
}: ButtonProps) {
  const loadingDescriptionId = useId();
  const isDisabled = disabled || loading;
  const hasLoadingLabel = loading && loadingLabel !== undefined;
  const hasInlineLoadingIndicator = loading && size !== "icon";
  const buttonClassName = [
    styles.button,
    buttonVariants[variant],
    buttonSizes[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const describedBy = [
    buttonAttributes["aria-describedby"],
    hasLoadingLabel ? loadingDescriptionId : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <button
        {...buttonAttributes}
        aria-busy={loading || buttonAttributes["aria-busy"]}
        aria-describedby={describedBy || undefined}
        className={buttonClassName}
        data-loading={hasInlineLoadingIndicator || undefined}
        disabled={isDisabled}
        type={type}
      >
        {loading && (
          <Spinner
            className={styles.loadingSpinner}
            size={loadingIndicatorSizes[size]}
          />
        )}
        {children}
      </button>
      {hasLoadingLabel && (
        <span
          aria-label={loadingLabel}
          className={styles.loadingAnnouncement}
          id={loadingDescriptionId}
          role="status"
        >
          {loadingLabel}
        </span>
      )}
    </>
  );
}
