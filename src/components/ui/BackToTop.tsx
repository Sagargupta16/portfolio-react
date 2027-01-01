import { motion, AnimatePresence } from "motion/react";
import { ChevronUp } from "lucide-react";
import useBreakpoint from "@hooks/useBreakpoint";
import useMotionPreference from "@hooks/useMotionPreference";
import useReadingDown from "@hooks/useReadingDown";
import useScrolledPast from "@hooks/useScrolledPast";
import useSectionNavigation from "@hooks/useSectionNavigation";
import { BLUE_LIGHT, DURATION, EASING, GLASS_BORDER } from "@/constants/theme";
import { getUiCopy } from "@data/copyShell";

const SCROLL_THRESHOLD_PX = 500;

/* Lift plus a sky border tint; the black depth shadow below stays static.
   A literal, because Motion cannot tween a colour written as rgb(var(...)). */
const HOVER_LIFT = { y: -2, borderColor: "rgba(56, 189, 248, 0.3)" };

const BackToTop = () => {
   const { isMobile, isTablet } = useBreakpoint();
   const readingDown = useReadingDown();
   const visible =
      useScrolledPast(SCROLL_THRESHOLD_PX) &&
      !((isMobile || isTablet) && readingDown);
   const { navigateToSection } = useSectionNavigation();
   const { reducedMotion } = useMotionPreference();
   const lift = reducedMotion ? undefined : HOVER_LIFT;

   return (
      <AnimatePresence>
         {visible && (
            <motion.button
               onClick={() => navigateToSection("hero")}
               initial={{ opacity: 0, scale: 0.8, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.8, y: 20 }}
               whileHover={lift}
               whileFocus={lift}
               whileTap={{ scale: 0.9 }}
               transition={{ duration: DURATION.quick, ease: EASING.brisk }}
               style={{
                  position: "fixed",
                  // In the page gutter on desktop, clear of the content column.
                  bottom: isMobile ? 20 : 16,
                  right: isMobile ? 20 : 16,
                  zIndex: 30,
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  border: `1px solid ${GLASS_BORDER}`,
                  background: "rgb(var(--ch-glass) / 0.5)",
                  color: BLUE_LIGHT,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 20px rgb(var(--ch-black) / 0.4)",
               }}
               aria-label={getUiCopy().back_to_top}
            >
               <ChevronUp size={20} />
            </motion.button>
         )}
      </AnimatePresence>
   );
};

export default BackToTop;
