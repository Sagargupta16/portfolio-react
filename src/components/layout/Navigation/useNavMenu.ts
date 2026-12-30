import { useCallback, useEffect, useId, useRef, useState } from "react";

/**
 * The disclosure behind both nav menus: "More" on wide screens and the page
 * map on phones. Escape closes it and hands focus back to the trigger; an
 * outside press or focus moving elsewhere closes it where the visitor went.
 */
const useNavMenu = () => {
   const [open, setOpen] = useState(false);
   const wrapRef = useRef<HTMLDivElement>(null);
   const triggerRef = useRef<HTMLButtonElement>(null);
   const panelId = useId();

   const close = useCallback(() => setOpen(false), []);
   /** Close from inside the panel, where the focused control goes away. */
   const dismiss = useCallback(() => {
      setOpen(false);
      triggerRef.current?.focus();
   }, []);

   useEffect(() => {
      if (!open) return;
      const onPointerDown = (e: PointerEvent) => {
         if (!wrapRef.current?.contains(e.target as Node)) close();
      };
      // Skips an Escape a layer above (the palette) already handled, so one
      // press closes only the topmost layer.
      const onKeyDown = (e: KeyboardEvent) => {
         if (e.key !== "Escape" || e.defaultPrevented) return;
         e.preventDefault();
         dismiss();
      };
      document.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("keydown", onKeyDown);
      return () => {
         document.removeEventListener("pointerdown", onPointerDown);
         document.removeEventListener("keydown", onKeyDown);
      };
   }, [open, close, dismiss]);

   // A press on the panel's own padding blurs to nothing; only a move to
   // another control counts as leaving.
   const onBlur = (e: React.FocusEvent<HTMLDivElement>) => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
         close();
   };

   return {
      open,
      setOpen,
      close,
      dismiss,
      wrapRef,
      triggerRef,
      panelId,
      onBlur,
   };
};

export default useNavMenu;
