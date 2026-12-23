import styles from "@/components/feedback/spinner.module.css";

/**
 * Accessible status indicator properties for an ongoing operation.
 */
export interface SpinnerProps {
  /** Optional localized label; without one the spinner is decorative. */
  readonly label?: string;
  /** Visual size in CSS pixels. */
  readonly size?: number;
  /** Optional class used by a composing application. */
  readonly className?: string;
}

/**
 * Renders a reduced-motion-aware progress indicator.
 *
 * @param props - Accessible label, size, and optional class.
 * @returns A spinner with status semantics when labelled.
 */
export function Spinner({ className = "", label, size = 16 }: SpinnerProps) {
  const spinnerClassName = [styles.spinner, className]
    .filter(Boolean)
    .join(" ");
  const style = { height: size, width: size };

  return label === undefined ? (
    <span aria-hidden="true" className={spinnerClassName} style={style} />
  ) : (
    <span
      aria-label={label}
      className={spinnerClassName}
      role="status"
      style={style}
    />
  );
}
