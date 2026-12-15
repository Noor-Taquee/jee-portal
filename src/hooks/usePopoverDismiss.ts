import { useEffect, type RefObject } from "react";

/**
 * Enables downward drag-to-dismiss gesture support on a popover element via a
 * dedicated drag handle using pointer events and velocity tracking.
 * @param card - Ref to the popover container (`HTMLDivElement`) being dragged and dismissed.
 * @param handle - Ref to the drag handle (`HTMLSpanElement`) that captures pointer gestures.
 */
export function usePopoverDismiss(
  card: RefObject<HTMLDivElement | null>,
  handle: RefObject<HTMLSpanElement | null>
) {
  useEffect(() => {
    const cardEl = card.current;
    const handleEl = handle.current;
    if (!cardEl || !handleEl) return;

    let startY = 0;
    let lastY = 0;
    let lastT = 0;
    /** `px/ms`, positive = downward */
    let velocity = 0;
    let dragging = false;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      startY = lastY = e.clientY;
      lastT = e.timeStamp;
      velocity = 0;
      handleEl.setPointerCapture(e.pointerId);
      // follow the finger without lag
      cardEl.style.transition = "none";
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      // Change in time
      const dt = e.timeStamp - lastT;
      if (dt > 0) {
        // Change in position
        const dy = e.clientY - lastY;
        velocity = dy / dt;
      }

      // update variables
      lastY = e.clientY;
      lastT = e.timeStamp;

      // never drag upward
      const change = Math.max(0, e.clientY - startY);
      cardEl.style.transform = `translateY(${change}px)`;
    };

    const onEnd = (e: PointerEvent) => {
      if (!dragging) return;

      dragging = false;

      const dy = Math.max(0, e.clientY - startY);

      // hand control back to the stylesheet
      cardEl.style.transition = "";

      let shouldClose = false;
      if (dy > cardEl.offsetHeight * 0.3 || velocity > 0.6) {
        shouldClose = true;
      }

      if (velocity < 0) {
        shouldClose = false;
      }

      if (dy > cardEl.offsetHeight * 0.8) {
        shouldClose = true;
      }

      if (shouldClose) {
        // existing exit transition continues from here
        cardEl.hidePopover();
      }

      // snaps back if it didn't close
      cardEl.style.transform = "";
    };

    handleEl.addEventListener("pointerdown", onDown);
    handleEl.addEventListener("pointermove", onMove);
    handleEl.addEventListener("pointerup", onEnd);
    handleEl.addEventListener("pointercancel", onEnd);
    return () => {
      handleEl.removeEventListener("pointerdown", onDown);
      handleEl.removeEventListener("pointermove", onMove);
      handleEl.removeEventListener("pointerup", onEnd);
      handleEl.removeEventListener("pointercancel", onEnd);
    };
  }, [card, handle]);
}
