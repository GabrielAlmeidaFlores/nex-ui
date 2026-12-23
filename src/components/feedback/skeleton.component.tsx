import type { CSSProperties } from "react";

import styles from "@/components/feedback/skeleton.module.css";

/**
 * Visual shape available to a content placeholder.
 */
export type SkeletonShape = "text" | "rectangular" | "circular";

/**
 * Properties for a decorative, theme-aware content placeholder.
 */
export interface SkeletonProps {
  /** Optional width expressed as a CSS width value. */
  readonly width?: CSSProperties["width"];
  /** Optional height expressed as a CSS height value. */
  readonly height?: CSSProperties["height"];
  /** Placeholder geometry; defaults to `rectangular`. */
  readonly shape?: SkeletonShape;
  /** Optional class for layout composition. */
  readonly className?: string;
}

const skeletonShapes = {
  circular: styles.circular,
  rectangular: styles.rectangular,
  text: styles.text,
} satisfies Record<SkeletonShape, string>;

/**
 * Renders an aria-hidden placeholder without implying that content is ready.
 *
 * @param props - Shape and optional layout dimensions.
 * @returns A decorative placeholder element.
 */
export function Skeleton({
  className = "",
  height,
  shape = "rectangular",
  width,
}: SkeletonProps) {
  const skeletonClassName = [styles.skeleton, skeletonShapes[shape], className]
    .filter(Boolean)
    .join(" ");
  const style = { height, width };

  return (
    <span aria-hidden="true" className={skeletonClassName} style={style} />
  );
}
