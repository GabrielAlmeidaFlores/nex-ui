import type { ReactNode } from "react";

import { Icon } from "@/components/actions/icon.js";
import type { IconName } from "@/adapters/icon-adapter.js";
import styles from "@/components/feedback/empty-state.module.css";

/**
 * Localized content and optional actions for a generic empty state.
 */
export interface EmptyStateProps {
  /** Descriptive heading supplied by the consuming application. */
  readonly title: string;
  /** Optional supporting description supplied by the consumer. */
  readonly detail?: string;
  /** Optional Nex UI icon identifier; decorative by default. */
  readonly icon?: IconName;
  /** Optional caller-owned action rendered below the description. */
  readonly action?: ReactNode;
  /** Optional class for application layout composition. */
  readonly className?: string;
}

/**
 * Presents an accessible empty result without owning product copy.
 *
 * @param props - Localized text, optional icon, action, and class.
 * @returns A themed empty-state region.
 */
export function EmptyState({
  action,
  className = "",
  detail,
  icon = "filter",
  title,
}: EmptyStateProps) {
  const emptyClassName = [styles.emptyState, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={emptyClassName}>
      <Icon name={icon} size={20} />
      <h3>{title}</h3>
      {detail === undefined ? null : <p>{detail}</p>}
      {action}
    </div>
  );
}
