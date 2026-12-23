import { Spinner } from "@/components/feedback/spinner.component.js";
import styles from "@/components/feedback/loading-state.module.css";

/**
 * Properties for an accessible, localized loading message.
 */
export interface LoadingStateProps {
  /** Required consumer-provided pending message. */
  readonly label: string;
  /** Optional supporting copy for an operation that needs more context. */
  readonly detail?: string;
  /** Optional class for application-specific layout. */
  readonly className?: string;
}

/**
 * Renders an accessible status with a reusable decorative spinner.
 *
 * @param props - Consumer-owned loading copy and optional class.
 * @returns A polite, busy status region.
 */
export function LoadingState({
  className = "",
  detail,
  label,
}: LoadingStateProps) {
  const hasDetail = detail !== undefined;
  const loadingStateClassName = [styles.loadingState, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      aria-busy="true"
      aria-label={label}
      className={loadingStateClassName}
      role="status"
    >
      <Spinner size={18} />
      <span>{label}</span>
      {hasDetail && <span className={styles.detail}>{detail}</span>}
    </div>
  );
}
