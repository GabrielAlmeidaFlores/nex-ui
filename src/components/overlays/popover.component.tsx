import { useRef, type MouseEvent, type ReactNode } from "react";

import { useDialogFocus } from "@/accessibility/use-dialog-focus.js";
import styles from "@/components/overlays/popover.module.css";

/**
 * Caller-owned content and dismissal contract for an accessible popover dialog.
 */
export interface PopoverProps {
  /** Stable identifier referenced by the trigger's `aria-controls`. */
  readonly id: string;
  /** Identifier of the visible heading that names this dialog. */
  readonly labelledBy: string;
  /** Content rendered inside the accessible dialog. */
  readonly children: ReactNode;
  /** Callback invoked by Escape or a backdrop interaction. */
  readonly onClose: () => void;
  /** Optional consumer style class appended to the dialog. */
  readonly className?: string;
  /** Optional consumer style class appended to the backdrop. */
  readonly backdropClassName?: string;
  /** Optional description element referenced by `aria-describedby`. */
  readonly describedBy?: string;
}

/**
 * Renders a named dialog with focus containment, restoration, and dismissal.
 *
 * @remarks
 * It stays in the React DOM tree rather than using a portal, so scoped theme
 * variables inherit naturally. Callers own localized content and open state.
 *
 * @param props - Stable dialog ids, content, and dismissal behavior.
 * @returns A themed dialog and dismissible backdrop.
 */
export function Popover({
  backdropClassName = "",
  children,
  className = "",
  describedBy,
  id,
  labelledBy,
  onClose,
}: PopoverProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const backdropClassNames = [styles.backdrop, backdropClassName]
    .filter(Boolean)
    .join(" ");
  const dialogClassNames = [styles.dialog, className].filter(Boolean).join(" ");

  useDialogFocus(dialogRef, onClose);

  return (
    <div
      className={backdropClassNames}
      onMouseDown={(event: MouseEvent<HTMLDivElement>) => {
        const isBackdropPress = event.target === event.currentTarget;

        if (isBackdropPress) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        aria-describedby={describedBy}
        aria-labelledby={labelledBy}
        aria-modal="true"
        className={dialogClassNames}
        id={id}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  );
}
