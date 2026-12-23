import type { HTMLAttributes } from "react";

import styles from "@/components/data-display/badge.module.css";

/**
 * Semantic statuses available to business-owned status mappings.
 */
export type BadgeVariant =
  "neutral" | "success" | "warning" | "danger" | "info";

/**
 * Native span attributes with a Nex UI status variant.
 */
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Semantic presentation variant; defaults to `neutral`. */
  readonly variant?: BadgeVariant;
}

/**
 * Renders a concise, theme-aware status label without domain assumptions.
 *
 * @param props - Label content, generic status variant, and span attributes.
 * @returns A semantic status badge.
 */
export function Badge({
  children,
  className = "",
  variant = "neutral",
  ...spanAttributes
}: BadgeProps) {
  const badgeClassName = [styles.badge, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <span {...spanAttributes} className={badgeClassName}>
      {children}
    </span>
  );
}
