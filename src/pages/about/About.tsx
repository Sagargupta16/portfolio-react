import { useMemo } from "react";
import { motion, type Variants } from "motion/react";
import { getAbout, getAvailability } from "@data/personal";
import { getCertifications, getCodingPlatformStats } from "@data/achievements";
import { getSectionCopy } from "@data/sections";
import { staggerContainer, fadeInLeft, fadeInRight } from "@utils/animations";
import { GREEN, MONO_FONT, TEXT_PRIMARY, MAX_WIDTH } from "@/constants/theme";
import DevAvatar from "@components/ui/DevAvatar";
import useBreakpoint from "@hooks/useBreakpoint";
import PageSection from "@components/layout/PageSection";
import CharacterReveal from "@components/ui/CharacterReveal";
import HighlightCard from "./HighlightCard";
import QuickFacts from "./QuickFacts";
import { aboutFacts, fillAbout } from "../../../scripts/lib/about-facts.js";

/* The bio fades in as one block; its highlight cards then cascade in behind
   it. Colocated because the shared staggerContainer runs a tighter step, and
   the cards must not carry the delay themselves (see HighlightCard). */
const HIGHLIGHT_STAGGER_S = 0.08;
const HIGHLIGHT_LEAD_S = 0.15;
const highlightsContainer: Variants = {
   hidden: {},
   visible: {
      transition: {
         staggerChildren: HIGHLIGHT_STAGGER_S,
         delayChildren: HIGHLIGHT_LEAD_S,
      },
   },
};

const About = () => {
   const aboutInfo = getAbout();
   const availability = getAvailability();
   const { title, subtitle } = getSectionCopy("about");
   const { isMobile } = useBreakpoint();

   const highlights = useMemo(() => {
      const facts = aboutFacts({
         certifications: getCertifications(),
         coding_platform_stats: getCodingPlatformStats(),
      });
      return [
         aboutInfo.current_role,
         aboutInfo.education,
         aboutInfo.specialization,
         aboutInfo.competitive_programming,
      ].map((line) => fillAbout(line, facts));
   }, [aboutInfo]);

   return (
      <PageSection id="about" title={title} subtitle={subtitle}>
         <div style={{ maxWidth: MAX_WIDTH, margin: "0 auto" }}>
            <motion.div
               style={{
                  display: "grid",
                  gridTemplateColumns: isMobile
                     ? "minmax(0, 1fr)"
                     : "repeat(2, minmax(0, 1fr))",
                  gap: isMobile ? 32 : 56,
                  alignItems: "center",
               }}
               variants={staggerContainer}
            >
               {/* Left - Avatar */}
               <motion.div
                  variants={fadeInLeft}
                  style={{
                     display: "flex",
                     flexDirection: "column",
                     alignItems: "center",
                  }}
               >
                  <div
                     style={
                        isMobile
                           ? {
                                width: 256,
                                height: 256,
                                transform: "scale(0.8)",
                                transformOrigin: "top left",
                             }
                           : undefined
                     }
                  >
                     <DevAvatar />
                  </div>
                  {/* Desktop fills the space under the portrait; phones keep
                      the facts after the bio. */}
                  {!isMobile && <QuickFacts isMobile={false} />}
               </motion.div>

               {/* Right - Bio */}
               <motion.div variants={fadeInRight}>
                  {/* Status pill */}
                  <div
                     style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "4px 12px",
                        borderRadius: 16,
                        background: `${GREEN}08`,
                        border: `1px solid ${GREEN}20`,
                        marginBottom: 20,
                     }}
                  >
                     <span
                        className="animate-glow-pulse"
                        style={{
                           width: 7,
                           height: 7,
                           borderRadius: "50%",
                           backgroundColor: GREEN,
                           flexShrink: 0,
                        }}
                     />
                     <span
                        style={{
                           fontFamily: MONO_FONT,
                           color: GREEN,
                           fontSize: isMobile ? 11 : 12,
                           fontWeight: 500,
                        }}
                     >
                        {availability}
                     </span>
                  </div>

                  {/* Greeting */}
                  <CharacterReveal
                     text={aboutInfo.greeting.replace(/^[^\s]+\s/, "")}
                     as="h3"
                     style={{
                        fontSize: isMobile ? 22 : 28,
                        fontWeight: 700,
                        color: TEXT_PRIMARY,
                        marginBottom: 16,
                        lineHeight: 1.2,
                     }}
                  />

                  {/* Highlights */}
                  <motion.div
                     variants={highlightsContainer}
                     style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                     }}
                  >
                     {highlights.map((text, i) => (
                        <HighlightCard
                           key={text}
                           text={text}
                           index={i}
                           isMobile={isMobile}
                        />
                     ))}
                  </motion.div>
               </motion.div>
            </motion.div>

            {isMobile && <QuickFacts isMobile />}
         </div>
      </PageSection>
   );
};

export default About;
