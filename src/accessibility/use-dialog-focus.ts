import { useEffect, useRef, type RefObject } from "react";

const focusableSelector = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type=hidden])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

/**
 * Traps keyboard focus within an open dialog and restores it on dismissal.
 *
 * @param dialogRef - Reference to the active dialog container.
 * @param onClose - Callback used when Escape is pressed.
 */
export function useDialogFocus(
  dialogRef: RefObject<HTMLElement | null>,
  onClose: () => void,
): void {
  const closeCallback = useRef(onClose);
  closeCallback.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (dialog === null) {
      return;
    }

    const activeDialog = dialog;
    const focusableElements = Array.from(
      activeDialog.querySelectorAll<HTMLElement>(focusableSelector),
    );
    const firstFocusable = focusableElements[0];
    const initialFocus = firstFocusable ?? dialog;
    initialFocus.focus();

    function handleKeyDown(event: KeyboardEvent): void {
      const isEscape = event.key === "Escape";
      const isTab = event.key === "Tab";

      if (isEscape) {
        event.preventDefault();
        closeCallback.current();
      }

      if (!isTab) {
        return;
      }

      const currentFocusableElements = Array.from(
        activeDialog.querySelectorAll<HTMLElement>(focusableSelector),
      );
      const firstElement = currentFocusableElements[0];
      const lastElement =
        currentFocusableElements[currentFocusableElements.length - 1];
      const isFocusOutside = !activeDialog.contains(document.activeElement);
      const isFirstBackwardTab =
        event.shiftKey && document.activeElement === firstElement;
      const isLastForwardTab =
        !event.shiftKey && document.activeElement === lastElement;

      if (currentFocusableElements.length === 0 || isFocusOutside) {
        event.preventDefault();
        activeDialog.focus();
      } else if (isFirstBackwardTab && lastElement !== undefined) {
        event.preventDefault();
        lastElement.focus();
      } else if (isLastForwardTab && firstElement !== undefined) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      if (previousFocus?.isConnected) {
        previousFocus.focus();
      }
    };
  }, [dialogRef]);
}
