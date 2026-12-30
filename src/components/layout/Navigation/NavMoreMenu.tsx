import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import {
   EASING,
   GLASS_BORDER,
   TEXT_PRIMARY,
   TEXT_SECONDARY,
} from "@/constants/theme";
import { getUiCopy } from "@data/copyShell";
import NotesToggle from "./NotesToggle";
import useNavMenu from "./useNavMenu";

interface MoreSection {
   id: string;
   label: string;
   number: string;
   blurb?: string;
}

interface NavMoreMenuProps {
   sections: MoreSection[];
   activeSection: string;
   onNavigate: (id: string) => void;
   /** The shared nav pill, rendered when a section in this menu is active. */
   pill: React.ReactNode;
   labelStyle: React.CSSProperties;
   inactiveColor: string;
   /** Carry the "How it's built" toggle under the sections. */
   notes: boolean;
}

// Hovering out leaves a beat before closing, so a diagonal move from the
// trigger to the panel never drops the menu.
const CLOSE_DELAY_MS = 140;
const PANEL_TRANSITION = { duration: 0.16, ease: EASING.brisk };
const PANEL_HIDDEN = { opacity: 0, y: -6, scale: 0.97 };
const PANEL_SHOWN = { opacity: 1, y: 0, scale: 1 };
const HERE_ENTER = { opacity: 0, y: 12 };
const HERE_REST = { opacity: 1, y: 0 };
const HERE_EXIT = { opacity: 0, y: -12 };
const CHEVRON_TRANSITION = { duration: 0.18, ease: EASING.brisk };

const PANEL_STYLE: React.CSSProperties = {
   position: "absolute",
   top: "calc(100% + 8px)",
   left: 0,
   width: 320,
   // A phone on its side is shorter than the list, so it scrolls on its own.
   maxHeight: "calc(100dvh - 78px)",
   overflowY: "auto",
   overscrollBehavior: "contain",
   padding: 6,
   borderRadius: 14,
   background: "rgb(var(--ch-card))",
   border: `1px solid ${GLASS_BORDER}`,
   boxShadow: "0 16px 40px rgb(var(--ch-black) / 0.45)",
   transformOrigin: "top left",
   listStyle: "none",
   margin: 0,
};

/**
 * "More" in the desktop nav: a disclosure button over the secondary sections,
 * which adds the name of the one on screen ("More / Stats") while it is one of
 * them. Click toggles it everywhere; a mouse also opens it on hover, and the
 * first click after that keeps it open. useNavMenu closes it.
 */
const NavMoreMenu = ({
   sections,
   activeSection,
   onNavigate,
   pill,
   labelStyle,
   inactiveColor,
   notes,
}: Readonly<NavMoreMenuProps>) => {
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
   const closeTimerRef = useRef<number | undefined>(undefined);
   // A mouse opens the menu on hover; the click that usually follows on the
   // trigger should keep it open, not toggle it shut.
   const openedByHoverRef = useRef(false);
   const here = sections.find(({ id }) => id === activeSection);

   const cancelClose = () => globalThis.clearTimeout(closeTimerRef.current);

   useEffect(() => () => globalThis.clearTimeout(closeTimerRef.current), []);

   const onPointerEnter = (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelClose();
      // Only a hover that opens the menu arms the keep-open click. Entering
      // one that is already open (re-entered within the close delay, or opened
      // from the keyboard) leaves the next trigger click a plain toggle.
      if (!open) openedByHoverRef.current = true;
      setOpen(true);
   };
   const onPointerLeave = (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelClose();
      openedByHoverRef.current = false;
      closeTimerRef.current = globalThis.setTimeout(close, CLOSE_DELAY_MS);
   };
   const onTriggerClick = () => {
      if (openedByHoverRef.current) {
         openedByHoverRef.current = false;
         setOpen(true);
         return;
      }
      setOpen((o) => !o);
   };

   const pick = (id: string) => {
      close();
      onNavigate(id);
   };

   return (
      <div
         ref={wrapRef}
         style={{ position: "relative" }}
         onPointerEnter={onPointerEnter}
         onPointerLeave={onPointerLeave}
         onBlur={onBlur}
      >
         <motion.button
            ref={triggerRef}
            type="button"
            onClick={onTriggerClick}
            whileTap={{ scale: 0.97 }}
            animate={{
               color: here || open ? TEXT_PRIMARY : inactiveColor,
            }}
            style={{ ...labelStyle, display: "inline-flex", gap: 4 }}
            aria-expanded={open}
            aria-controls={panelId}
         >
            {here && pill}
            <span style={{ position: "relative" }}>{getUiCopy().nav.more}</span>
            <AnimatePresence mode="popLayout" initial={false}>
               {here && (
                  <motion.span
                     key={here.id}
                     className="nav-more-here"
                     initial={HERE_ENTER}
                     animate={HERE_REST}
                     exit={HERE_EXIT}
                     transition={PANEL_TRANSITION}
                  >
                     <span aria-hidden="true">/</span> {here.label}
                  </motion.span>
               )}
            </AnimatePresence>
            <motion.span
               aria-hidden="true"
               style={{ position: "relative", display: "inline-flex" }}
               animate={{ rotate: open ? 180 : 0 }}
               transition={CHEVRON_TRANSITION}
            >
               <ChevronDown size={14} />
            </motion.span>
         </motion.button>

         <AnimatePresence>
            {open && (
               <motion.ul
                  id={panelId}
                  data-lenis-prevent
                  style={PANEL_STYLE}
                  initial={PANEL_HIDDEN}
                  animate={PANEL_SHOWN}
                  exit={PANEL_HIDDEN}
                  transition={PANEL_TRANSITION}
               >
                  {sections.map((section) => {
                     const isActive = section.id === activeSection;
                     return (
                        <li key={section.id}>
                           <button
                              type="button"
                              className={`nav-more-item${isActive ? " is-active" : ""}`}
                              onClick={() => pick(section.id)}
                              aria-current={isActive ? "location" : undefined}
                           >
                              <span className="nav-number" aria-hidden="true">
                                 {section.number}
                              </span>
                              <span
                                 className="nav-more-item__label"
                                 style={{ color: TEXT_PRIMARY }}
                              >
                                 {section.label}
                              </span>
                              {section.blurb && (
                                 <span
                                    className="nav-more-item__blurb"
                                    style={{ color: TEXT_SECONDARY }}
                                 >
                                    {section.blurb}
                                 </span>
                              )}
                           </button>
                        </li>
                     );
                  })}
                  {notes && (
                     <li className="nav-more-notes">
                        <NotesToggle onToggled={dismiss} />
                     </li>
                  )}
               </motion.ul>
            )}
         </AnimatePresence>
      </div>
   );
};

export default NavMoreMenu;
