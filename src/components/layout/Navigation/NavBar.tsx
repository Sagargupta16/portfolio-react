import { memo } from "react";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { DURATION, GLASS_BORDER } from "@/constants/theme";
import MakerMark from "@components/ui/MakerMark";
import useBreakpoint from "@hooks/useBreakpoint";
import { getUiCopy } from "@data/copyShell";
import { setPaletteOpen } from "@utils/paletteState";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";
import NotesToggle from "./NotesToggle";

const COPY = getUiCopy().nav;

interface NavBarProps {
   scrolled: boolean;
   activeSection: string;
   onNavigate: (id: string) => void;
}

const ENTRANCE_TRANSITION = {
   duration: DURATION.slow,
   ease: "easeOut" as const,
};

const NavBar = ({ scrolled, activeSection, onNavigate }: NavBarProps) => {
   const { isMobile, isTablet } = useBreakpoint();

   return (
      <motion.nav
         layoutRoot
         style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            height: 64,
            // Opaque once content scrolls under it, so no text shows through.
            backgroundColor: scrolled
               ? "rgb(var(--ch-bg))"
               : "rgb(var(--ch-bg) / 0.5)",
            borderBottom: scrolled
               ? "1px solid rgb(var(--ch-white) / 0.06)"
               : "1px solid transparent",
            transition: "background-color 0.3s, border-color 0.3s",
         }}
         initial={{ y: -80, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={ENTRANCE_TRANSITION}
         aria-label={COPY.label}
      >
         <div className="nav-row">
            {/* Logo mark */}
            <button
               onClick={() => onNavigate("hero")}
               style={{
                  width: 44,
                  height: 44,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  background: "rgb(var(--ch-white) / 0.06)",
                  border: `1px solid ${GLASS_BORDER}`,
                  borderRadius: 10,
               }}
               aria-label={COPY.top_label}
            >
               <MakerMark size={36} />
            </button>

            {isMobile ? (
               <MobileMenu
                  activeSection={activeSection}
                  onNavigate={onNavigate}
               />
            ) : (
               <DesktopNav
                  activeSection={activeSection}
                  onNavigate={onNavigate}
                  notesInMenu={isTablet}
               />
            )}

            <div className="nav-actions">
               {!isTablet && <NotesToggle />}
               {/* The phone menu carries its own search row. */}
               {!isMobile && (
                  <button
                     type="button"
                     onClick={() => setPaletteOpen(true)}
                     className={`palette-trigger${isTablet ? " palette-trigger-icon" : ""}`}
                     aria-label={COPY.palette_label}
                     aria-keyshortcuts="Control+K Meta+K"
                  >
                     <Search size={isTablet ? 18 : 14} aria-hidden="true" />
                     {!isTablet && <kbd>{COPY.palette_key}</kbd>}
                  </button>
               )}
               <button
                  onClick={() => onNavigate("contact")}
                  className="btn-pill nav-contact"
                  aria-current={
                     activeSection === "contact" ? "location" : undefined
                  }
               >
                  {COPY.contact}
               </button>
            </div>
         </div>
      </motion.nav>
   );
};

export default memo(NavBar);
