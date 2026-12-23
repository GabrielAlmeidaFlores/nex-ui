import type { HTMLAttributes } from "react";

import styles from "@/components/data-display/card.module.css";

/**
 * Native container attributes accepted by the generic Card.
 */
export type CardProps = HTMLAttributes<HTMLDivElement>;

/**
 * Renders a neutral content surface that composes with semantic tokens.
 *
 * @param props - Content and standard div attributes.
 * @returns A themed card container.
 */
export function Card({ className = "", ...attributes }: CardProps) {
  const cardClassName = [styles.card, className].filter(Boolean).join(" ");

  return <div {...attributes} className={cardClassName} />;
}
