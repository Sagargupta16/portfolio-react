import { memo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { NAV_SECTIONS } from "@/constants/sections";
import { DURATION, EASING } from "@/constants/theme";
import useScrollLock from "@hooks/useScrollLock";
import { getUiCopy } from "@data/copyShell";
import { setPaletteOpen } from "@utils/paletteState";
import NotesToggle from "./NotesToggle";
import useNavMenu from "./useNavMenu";

const COPY = getUiCopy().nav;

const STOPS = [{ id: "hero", label: COPY.home, number: "00" }, ...NAV_SECTIONS];

const SHEET_TRANSITION = {
   type: "spring",
   stiffness: 320,
   damping: 34,
} as const;
const RAIL_TRANSITION = {
   duration: DURATION.slow,
   delay: 0.12,
   ease: EASING.cinematic,
};
const LABEL_TRANSITION = { duration: 0.2, ease: EASING.brisk };
const ICON_TRANSITION = { duration: 0.18, ease: "easeOut" } as const;

interface MobileMenuProps {
   activeSection: string;
   onNavigate: (id: string) => void;
}

/**
 * The phone nav: one wide button that names the section on screen, over a
 * sheet that maps the whole page. The rail fills down to where the visitor is,
 * and the numbers are the ones on the section headings.
 */
const MobileMenu = ({ activeSection, onNavigate }: MobileMenuProps) => {
   const {
      open,
      setOpen,
      close,
      dismiss,
      wrapRef,
      triggerRef,
      panelId,
      onBlur,
   } = useNavMenu();
   useScrollLock(open);

   const activeIndex = STOPS.findIndex(({ id }) => id === activeSection);
   const here = activeIndex > 0 ? STOPS[activeIndex] : null;

   return (
      <div ref={wrapRef} className="nav-map" onBlur={onBlur}>
         <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="nav-map-trigger"
            aria-expanded={open}
            aria-controls={panelId}
         >
            {here && <span className="sr-only">{COPY.menu}: </span>}
            <span className="nav-map-here">
               <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                     key={here?.id ?? "menu"}
                     className="nav-map-here__label"
                     initial={{ y: 14, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     exit={{ y: -14, opacity: 0 }}
                     transition={LABEL_TRANSITION}
                  >
                     {here && (
                        <span className="nav-number" aria-hidden="true">
                           {here.number}
                        </span>
                     )}
                     {here?.label ?? COPY.menu}
                  </motion.span>
               </AnimatePresence>
            </span>
            <motion.span
               key={open ? "close" : "open"}
               initial={{ rotate: -90, opacity: 0 }}
               animate={{ rotate: 0, opacity: 1 }}
               transition={ICON_TRANSITION}
               aria-hidden="true"
            >
               {open ? <X size={18} /> : <Menu size={18} />}
            </motion.span>
         </button>

         <AnimatePresence>
            {open && (
               <motion.div
                  key="scrim"
                  className="nav-map-scrim"
                  onClick={close}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.quick }}
               />
            )}
            {open && (
               <motion.div
                  key="sheet"
                  id={panelId}
                  className="nav-map-sheet"
                  initial={{ y: "-100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={SHEET_TRANSITION}
               >
                  <div className="nav-map-scroll" data-lenis-prevent>
                     <div className="nav-map-list">
                        <motion.div
                           aria-hidden="true"
                           className="nav-map-rail"
                           initial={{ scaleY: 0 }}
                           animate={{
                              scaleY: activeIndex / (STOPS.length - 1),
                           }}
                           transition={RAIL_TRANSITION}
                        />
                        <ol aria-label={COPY.menu_label}>
                           {STOPS.map(({ id, label, number }, index) => (
                              <li key={id}>
                                 <button
                                    type="button"
                                    onClick={() => {
                                       close();
                                       onNavigate(id);
                                    }}
                                    className={`nav-map-stop${index < activeIndex ? " is-passed" : ""}`}
                                    aria-current={
                                       index === activeIndex
                                          ? "location"
                                          : undefined
                                    }
                                 >
                                    <span
                                       className="nav-number"
                                       aria-hidden="true"
                                    >
                                       {number}
                                    </span>
                                    {label}
                                 </button>
                              </li>
                           ))}
                        </ol>
                     </div>
                     <div className="nav-map-tools">
                        <button
                           type="button"
                           onClick={() => {
                              dismiss();
                              setPaletteOpen(true);
                           }}
                           className="palette-trigger annotations-trigger"
                        >
                           <Search size={14} aria-hidden="true" />
                           {COPY.search}
                        </button>
                        <NotesToggle onToggled={dismiss} />
                     </div>
                  </div>
               </motion.div>
            )}
         </AnimatePresence>
      </div>
   );
};

export default memo(MobileMenu);
