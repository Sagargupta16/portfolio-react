import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { motion } from "motion/react";
import useMediaQuery from "@hooks/useMediaQuery";
import usePauseOffscreen from "@hooks/usePauseOffscreen";
import useRailFocus from "@hooks/useRailFocus";
import { fadeInUp } from "@utils/animations";
import { DURATION, EASING, MEDIA_QUERIES } from "@/constants/theme";
import SkillChip from "./SkillChip";
import { CHIP_LIFT, CHIP_SIZES } from "./skillChipStyles";
// Shared with the learning-badge rail: the .badge-rail loop and the
// .skill-rail tweaks live in one file.
import "@pages/achievement/badge-rail.css";

interface SkillRailProps {
   items: string[];
   /** Run right to left's mirror image, so stacked rails pass each other. */
   reverse?: boolean;
   /** The compact chips of the secondary categories. */
   small?: boolean;
}

/* One copy of the list must be wider than the rail or the seam shows a gap.
   A short category repeats inside each copy until it reaches this many chips
   (about 1,400px at ~120px a chip, clear of the 1,152px section). */
const MIN_CHIPS_PER_COPY = 12;
/* Every rail travels at the same speed whatever its length: the loop runs for
   one copy's measured width at this rate. The chip-count estimate covers the
   first paint, before the track has been measured. */
const PX_PER_SECOND = 40;
const SECONDS_PER_CHIP = 3;
const SHIFT_TRANSITION = { duration: DURATION.quick, ease: EASING.brisk };

/**
 * One category as a slow marquee of skill chips, like the learning-badge rail:
 * the .badge-rail stylesheet owns the loop, the edge fades and the hover pause.
 * The first round of the first copy is the real list, and its linked chips take
 * keyboard focus; every repeat after it is decorative.
 */
const SkillRail = ({
   items,
   reverse = false,
   small = false,
}: Readonly<SkillRailProps>) => {
   const canHover = useMediaQuery(MEDIA_QUERIES.hover);
   const railRef = useRef<HTMLDivElement>(null);
   const trackRef = useRef<HTMLDivElement>(null);
   usePauseOffscreen(railRef);
   const { shift, onFocus, onBlur } = useRailFocus(railRef);

   // Set the duration on the element itself, so a font swap or resize never
   // re-renders the chips. The track holds two copies; one copy is half.
   useLayoutEffect(() => {
      const rail = railRef.current;
      const track = trackRef.current;
      if (!rail || !track) return;
      const apply = () => {
         const copyWidth = track.scrollWidth / 2;
         if (copyWidth > 0) {
            rail.style.setProperty(
               "--rail-duration",
               `${(copyWidth / PX_PER_SECOND).toFixed(1)}s`,
            );
         }
      };
      apply();
      const observer = new ResizeObserver(apply);
      observer.observe(track);
      return () => observer.disconnect();
   }, []);

   const repeats = Math.max(1, Math.ceil(MIN_CHIPS_PER_COPY / items.length));
   const copy = Array.from({ length: repeats }, (_, round) =>
      items.map((name) => ({ name, round })),
   ).flat();

   const railStyle = {
      "--rail-duration": `${copy.length * SECONDS_PER_CHIP}s`,
      "--rail-gap": `${(small ? CHIP_SIZES.small : CHIP_SIZES.regular).columnGap}px`,
   } as CSSProperties;

   const renderCopy = (half: number) => (
      <ul className="badge-rail__group skill-rail__group">
         {copy.map(({ name, round }) => {
            const decorative = half + round > 0;
            return (
               <li
                  key={`${round}:${name}`}
                  aria-hidden={decorative || undefined}
               >
                  <SkillChip
                     name={name}
                     small={small}
                     decorative={decorative}
                     hover={canHover ? CHIP_LIFT : undefined}
                     focus={CHIP_LIFT}
                  />
               </li>
            );
         })}
      </ul>
   );

   return (
      <motion.div
         ref={railRef}
         variants={fadeInUp}
         className={`badge-rail skill-rail${reverse ? " skill-rail--reverse" : ""}`}
         style={railStyle}
         onFocus={onFocus}
         onBlur={onBlur}
      >
         <motion.div animate={{ x: shift }} transition={SHIFT_TRANSITION}>
            <div ref={trackRef} className="badge-rail__track">
               {renderCopy(0)}
               {renderCopy(1)}
            </div>
         </motion.div>
      </motion.div>
   );
};

export default SkillRail;
