import { forwardRef, type ForwardedRef, type InputHTMLAttributes } from "react";

import styles from "@/components/inputs/text-input.module.css";

/**
 * Native input properties plus accessible validation and dimension variants.
 */
export interface TextInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  /** Applies the semantic invalid state and `aria-invalid` attribute. */
  readonly invalid?: boolean;
  /** Consistent control dimension; defaults to `md`. */
  readonly scale?: "sm" | "md" | "lg";
}

/**
 * Renders the native input used by the public TextInput component.
 *
 * @remarks
 * Forwarding the native ref supports form libraries and focus management.
 *
 * @param props - Native input attributes plus size and validation state.
 *
 * @param ref - Ref forwarded to the input element.
 *
 * @returns A theme-aware native input.
 */
function renderTextInput(
  {
    className = "",
    invalid = false,
    scale = "md",
    ...inputAttributes
  }: TextInputProps,
  ref: ForwardedRef<HTMLInputElement>,
) {
  const inputClassName = [
    styles.input,
    scale === "sm" ? styles.sm : "",
    scale === "lg" ? styles.lg : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <input
      {...inputAttributes}
      aria-invalid={invalid || inputAttributes["aria-invalid"]}
      className={inputClassName}
      ref={ref}
    />
  );
}

/**
 * Renders a theme-aware native input with a forwarded element ref.
 *
 * @remarks
 * Callers provide an associated label and error description through standard
 * HTML attributes; theme and invalid state remain semantic.
 */
export const TextInput = forwardRef(renderTextInput);
