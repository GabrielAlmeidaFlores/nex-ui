import styles from "@/components/feedback/circular-progress.module.css";

/**
 * Radius of the progress ring inside its 24-unit view box.
 */
const CIRCULAR_PROGRESS_RADIUS = 9;
/**
 * Circumference of the circular progress path.
 */
const CIRCULAR_PROGRESS_CIRCUMFERENCE = 2 * Math.PI * CIRCULAR_PROGRESS_RADIUS;
/**
 * Size of the circular progress SVG coordinate space.
 */
const CIRCULAR_PROGRESS_VIEWBOX_SIZE = 24;

/**
 * Properties for an accessible determinate circular progress indicator.
 */
export interface CircularProgressProps {
  /** Required consumer-provided description of the progress operation. */
  readonly label: string;
  /** Measured progress from 0 to 100; values are clamped to this range. */
  readonly value: number;
  /** Diameter in CSS pixels; defaults to 24. */
  readonly size?: number;
  /** Optional class for layout composition. */
  readonly className?: string;
}

/**
 * Renders a theme-aware SVG progress ring with native progress semantics.
 *
 * @param props - Accessible label, measured progress, and optional size.
 * @returns A labelled circular progressbar.
 * @throws {RangeError} If the measured value is not finite.
 */
export function CircularProgress({
  className = "",
  label,
  size = CIRCULAR_PROGRESS_VIEWBOX_SIZE,
  value,
}: CircularProgressProps) {
  const isFiniteValue = Number.isFinite(value);

  if (!isFiniteValue) {
    throw new RangeError("CircularProgress value must be finite.");
  }

  const normalizedValue = Math.min(Math.max(value, 0), 100);
  const strokeDashoffset =
    CIRCULAR_PROGRESS_CIRCUMFERENCE * (1 - normalizedValue / 100);
  const progressClassName = [styles.progress, className]
    .filter(Boolean)
    .join(" ");
  const style = { height: size, width: size };

  return (
    <svg
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={normalizedValue}
      className={progressClassName}
      role="progressbar"
      style={style}
      viewBox={`0 0 ${CIRCULAR_PROGRESS_VIEWBOX_SIZE} ${CIRCULAR_PROGRESS_VIEWBOX_SIZE}`}
    >
      <circle
        className={styles.track}
        cx={CIRCULAR_PROGRESS_VIEWBOX_SIZE / 2}
        cy={CIRCULAR_PROGRESS_VIEWBOX_SIZE / 2}
        r={CIRCULAR_PROGRESS_RADIUS}
      />
      <circle
        className={styles.value}
        cx={CIRCULAR_PROGRESS_VIEWBOX_SIZE / 2}
        cy={CIRCULAR_PROGRESS_VIEWBOX_SIZE / 2}
        r={CIRCULAR_PROGRESS_RADIUS}
        strokeDasharray={CIRCULAR_PROGRESS_CIRCUMFERENCE}
        strokeDashoffset={strokeDashoffset}
      />
    </svg>
  );
}
