import { useRef, type CSSProperties } from "react";
import { motion } from "motion/react";
import type { LearningBadge } from "@/types";
import usePauseOffscreen from "@hooks/usePauseOffscreen";
import useRailFocus from "@hooks/useRailFocus";
import { fadeInUp, VIEWPORT_MARGIN } from "@utils/animations";
import { DURATION, EASING } from "@/constants/theme";
import RailBadge from "./RailBadge";
import "./badge-rail.css";

interface BadgeRailProps {
   badges: LearningBadge[];
   size: number;
   gap: number;
   /** Seconds for one full loop, i.e. one copy of the list passing by. */
   loopSeconds: number;
}

const SHIFT_TRANSITION = { duration: DURATION.quick, ease: EASING.brisk };

/**
 * Slow horizontal marquee of learning badges. The stylesheet (.badge-rail)
 * owns the loop: a CSS transform keyframe on the track, paused on hover and
 * focus-within, soft mask fades at both ends. Two copies of the list make the
 * loop seamless; the second is decorative.
 */
const BadgeRail = ({ badges, size, gap, loopSeconds }: BadgeRailProps) => {
   const railRef = useRef<HTMLDivElement>(null);
   const { shift, onFocus, onBlur } = useRailFocus(railRef);
   // Off-screen the track falls off the compositor and costs a full core.
   usePauseOffscreen(railRef);

   const railStyle = {
      "--rail-duration": `${loopSeconds}s`,
      "--rail-gap": `${gap}px`,
   } as CSSProperties;

   const renderGroup = (decorative: boolean) => (
      <ul className="badge-rail__group" aria-hidden={decorative || undefined}>
         {badges.map((badge) => (
            <li key={badge.badgeId}>
               <RailBadge badge={badge} size={size} decorative={decorative} />
            </li>
         ))}
      </ul>
   );

   return (
      <motion.div
         ref={railRef}
         className="badge-rail"
         style={railStyle}
         variants={fadeInUp}
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, margin: VIEWPORT_MARGIN }}
         onFocus={onFocus}
         onBlur={onBlur}
      >
         <motion.div animate={{ x: shift }} transition={SHIFT_TRANSITION}>
            <div className="badge-rail__track">
               {renderGroup(false)}
               {renderGroup(true)}
            </div>
         </motion.div>
      </motion.div>
   );
};

export default BadgeRail;
