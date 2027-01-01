import { useState, type FocusEvent, type RefObject } from "react";

/* A focused item is slid at least this far inside the rail, clear of the
   edge fades: 12% of the rail width, never under 48px. */
const FOCUS_PAD_RATIO = 0.12;
const FOCUS_PAD_MIN = 48;

/**
 * Keyboard focus inside a marquee rail. Focus pauses the loop (CSS), but the
 * focused item may already have travelled out of the clipped viewport, and the
 * rail is overflow: clip, so the browser never scrolls it itself. `shift` is
 * how far to slide the whole track to bring the item back in view.
 */
const useRailFocus = (railRef: RefObject<HTMLElement | null>) => {
   const [shift, setShift] = useState(0);

   const onFocus = (event: FocusEvent<HTMLElement>) => {
      const rail = railRef.current;
      // A mouse press focuses too; sliding then would pull the item out from
      // under the pointer before the click lands.
      if (!rail || !event.target.matches(":focus-visible")) return;
      const bounds = rail.getBoundingClientRect();
      const target = event.target.getBoundingClientRect();
      const pad = Math.max(FOCUS_PAD_MIN, bounds.width * FOCUS_PAD_RATIO);
      let delta = 0;
      if (target.left < bounds.left + pad) {
         delta = bounds.left + pad - target.left;
      } else if (target.right > bounds.right - pad) {
         delta = bounds.right - pad - target.right;
      }
      if (delta !== 0) setShift((current) => current + delta);
   };

   // Focus leaving the rail hands the track back to the loop.
   const onBlur = (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setShift(0);
   };

   return { shift, onFocus, onBlur };
};

export default useRailFocus;
