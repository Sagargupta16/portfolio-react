import type { CSSProperties } from "react";
import {
   motion,
   type TargetAndTransition,
   type Transition,
   type Variants,
} from "motion/react";
import { MONO_FONT, TEXT_MUTED, TEXT_PRIMARY } from "@/constants/theme";
import { getSectionCopy } from "@data/sections";
import useSectionNavigation from "@hooks/useSectionNavigation";
import { fillTemplate } from "@utils/fillTemplate";
import { projectsWithSkill } from "@utils/projectSkills";
import { showProjects } from "@utils/projectView";
import { getSkillIcon } from "@utils/skillIcons";
import { CHIP_SIZES } from "./skillChipStyles";

const COPY = getSectionCopy("skills").chip;

// At rest the chip is flat: the hairline and fill are fully transparent; the
// lift (skillChipStyles) fades them in. Motion owns every property (no CSS
// :hover), and its hover gesture ignores touch pointers, so a tap on a phone
// never leaves a sticky state.
const TRANSPARENT = "rgba(255, 255, 255, 0)";
const CHIP_TRANSITION: Transition = {
   scale: { type: "spring", stiffness: 500, damping: 28 },
   borderColor: { duration: 0.2 },
   backgroundColor: { duration: 0.2 },
};

const CHIP_BASE: CSSProperties = {
   display: "inline-flex",
   alignItems: "center",
   flexShrink: 0,
   whiteSpace: "nowrap",
   fontWeight: 600,
   color: TEXT_PRIMARY,
   borderWidth: 1,
   borderStyle: "solid",
   borderColor: TRANSPARENT,
   backgroundColor: TRANSPARENT,
   borderRadius: 10,
};
const COUNT_STYLE: CSSProperties = {
   padding: "1px 6px",
   borderRadius: 6,
   background: "rgb(var(--ch-white) / 0.06)",
   color: TEXT_MUTED,
   fontFamily: MONO_FONT,
   fontSize: 11,
   fontVariantNumeric: "tabular-nums",
};

interface SkillChipProps {
   name: string;
   small?: boolean;
   /** A rail's repeated copy: hidden from AT and skipped by Tab. */
   decorative?: boolean;
   /** Lift on hover; undefined where the pointer cannot hover or in Reduced. */
   hover?: TargetAndTransition;
   focus?: TargetAndTransition;
   variants?: Variants;
   custom?: number;
}

/**
 * Icon + bold name (akobir tech-stack style, no box at rest). Brand glyphs
 * carry their official colour; the label stays white. A skill that projects
 * on this page use also shows how many, and opens them.
 */
const SkillChip = ({
   name,
   small = false,
   decorative = false,
   hover,
   focus,
   variants,
   custom,
}: Readonly<SkillChipProps>) => {
   const { navigateToSection } = useSectionNavigation();
   const size = small ? CHIP_SIZES.small : CHIP_SIZES.regular;
   const icon = getSkillIcon(name);
   const count = projectsWithSkill(name).length;
   const style: CSSProperties = {
      ...CHIP_BASE,
      padding: size.padding,
      gap: size.gap,
      fontSize: size.fontSize,
      cursor: count ? "pointer" : "default",
   };
   const content = (
      <>
         {icon && (
            <icon.Icon
               size={size.icon}
               color={icon.color}
               style={{ flexShrink: 0 }}
               aria-hidden="true"
            />
         )}
         {name}
         {count > 0 && <span style={COUNT_STYLE}>{count}</span>}
      </>
   );
   if (count > 0) {
      return (
         <motion.button
            type="button"
            className="skill-chip-link"
            tabIndex={decorative ? -1 : undefined}
            aria-label={fillTemplate(
               count === 1 ? COPY.projects_one : COPY.projects_many,
               { skill: name, count },
            )}
            onClick={() => {
               showProjects({ filter: "All", skill: name });
               navigateToSection("projects");
            }}
            custom={custom}
            variants={variants}
            whileHover={hover}
            whileFocus={focus}
            transition={CHIP_TRANSITION}
            style={style}
         >
            {content}
         </motion.button>
      );
   }
   // With no hover, focus or variant target nothing animates, so a static chip
   // skips the Motion wrapper and renders a plain span.
   if (!hover && !focus && !variants)
      return <span style={style}>{content}</span>;
   return (
      <motion.span
         custom={custom}
         variants={variants}
         whileHover={hover}
         whileFocus={focus}
         transition={CHIP_TRANSITION}
         style={style}
      >
         {content}
      </motion.span>
   );
};

export default SkillChip;
