import type { ButtonHTMLAttributes } from "react";

/**
 * Semantic visual intents supported by the generic Button.
 */
export type ButtonVariant =
  "primary" | "secondary" | "outline" | "ghost" | "destructive";

/**
 * Consistent control dimensions used across Nex UI.
 */
export type ButtonSize = "sm" | "md" | "lg" | "icon";

/**
 * Native button properties plus Nex UI visual and loading behavior.
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual intent; defaults to `primary`. */
  readonly variant?: ButtonVariant;
  /** Control dimension; defaults to `md`. */
  readonly size?: ButtonSize;
  /** Announces and prevents interaction while an operation is pending. */
  readonly loading?: boolean;
  /** Localized pending description announced without replacing the button name. */
  readonly loadingLabel?: string;
}
