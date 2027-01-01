import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { Variants } from "motion/react";
import type { Service } from "@/types";
import useBreakpoint from "@hooks/useBreakpoint";
import useMotionPreference from "@hooks/useMotionPreference";
import useSectionNavigation from "@hooks/useSectionNavigation";
import {
   DURATION,
   EASING,
   TEXT_PRIMARY,
   TEXT_SECONDARY,
} from "@/constants/theme";
import GlassCard from "@components/ui/GlassCard";
import { getSectionCopy } from "@data/sections";
import { getAllProjects } from "@data/projects";
import { fillTemplate } from "@utils/fillTemplate";
import { projectsWithSkill } from "@utils/projectSkills";
import { showProjects } from "@utils/projectView";
import {
   SERVICE_ICONS,
   ART_COLUMN,
   ART_COLUMN_WIDE,
   ART_STRIP_HEIGHT,
   accentFor,
   isWideArt,
} from "./servicesConstants";
import ServiceAnimation from "./ServiceAnimation";

const COPY = getSectionCopy("services");

interface ServiceCardProps {
   service: Service;
   index: number;
}

const bentoEntry: Variants = {
   hidden: { opacity: 0, y: 24 },
   visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: EASING.cinematic },
   },
};

/* Lift only: .glass-card CSS owns the border and background shift. */
const HOVER_LIFT = {
   y: -6,
   transition: { duration: DURATION.quick, ease: EASING.brisk },
};

/** How many projects the card links to, and the Projects view that shows them. */
const relatedProjects = (related: NonNullable<Service["related"]>) =>
   "skill" in related
      ? {
           count: projectsWithSkill(related.skill).length,
           view: { filter: "All", skill: related.skill } as const,
        }
      : {
           count: getAllProjects().filter((p) => p.group === related.group)
              .length,
           view: { filter: related.group },
        };

const ServiceCard = ({ service, index }: ServiceCardProps) => {
   const { isMobile } = useBreakpoint();
   const { reducedMotion } = useMotionPreference();
   const { navigateToSection } = useSectionNavigation();
   const colors = accentFor(index);
   const IconComponent = SERVICE_ICONS[service.key];
   const lift = reducedMotion ? undefined : HOVER_LIFT;
   // The wide-scene card leads the grid across the full row (services.css).
   const lead = isWideArt(service.key);
   const related = service.related && relatedProjects(service.related);
   const projectsText =
      related?.count === 1
         ? COPY.projects.one
         : fillTemplate(COPY.projects.many, { count: related?.count ?? 0 });
   const artColumn = lead ? ART_COLUMN_WIDE : ART_COLUMN;

   return (
      <GlassCard
         className={lead ? "service-card service-card--lead" : "service-card"}
         style={
            {
               "--action-accent": colors.icon,
               padding: 0,
               overflow: "hidden",
            } as CSSProperties
         }
         variants={bentoEntry}
         whileHover={lift}
         whileFocus={lift}
      >
         <div
            style={{
               display: "flex",
               flexDirection: isMobile ? "column" : "row",
               height: "100%",
            }}
         >
            {/* Left: Animation */}
            <div
               className="service-art"
               style={{
                  width: isMobile ? "100%" : artColumn,
                  minHeight: isMobile ? ART_STRIP_HEIGHT : "auto",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: `${colors.icon}06`,
                  borderRight: isMobile ? "none" : `1px solid ${colors.icon}12`,
                  borderBottom: isMobile
                     ? `1px solid ${colors.icon}12`
                     : "none",
                  position: "relative",
                  overflow: "hidden",
               }}
            >
               <div
                  className="service-art-light"
                  style={{
                     position: "absolute",
                     inset: 0,
                     background: `radial-gradient(circle at 50% 50%, ${colors.iconBg}, transparent 70%)`,
                     pointerEvents: "none",
                  }}
               />
               <ServiceAnimation
                  serviceKey={service.key}
                  color={colors.icon}
                  compact={isMobile}
               />
            </div>

            {/* Right: Content */}
            <div
               style={{
                  flex: 1,
                  minWidth: 0,
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
               }}
            >
               <h3
                  style={{
                     fontSize: 16,
                     fontWeight: 700,
                     lineHeight: 1.4,
                     color: TEXT_PRIMARY,
                     marginBottom: 12,
                     display: "flex",
                     alignItems: "center",
                     gap: 8,
                  }}
               >
                  <IconComponent
                     style={{
                        width: 16,
                        height: 16,
                        color: colors.icon,
                        flexShrink: 0,
                     }}
                  />
                  {service.title}
               </h3>

               <ul className="service-list">
                  {service.list.map((item) => (
                     <li
                        key={item}
                        style={{
                           display: "flex",
                           alignItems: "flex-start",
                           gap: 8,
                           color: TEXT_SECONDARY,
                           fontSize: 13,
                           lineHeight: 1.6,
                        }}
                     >
                        <span
                           style={{
                              width: 4,
                              height: 4,
                              borderRadius: "50%",
                              marginTop: 8,
                              flexShrink: 0,
                              backgroundColor: colors.dot,
                           }}
                        />
                        {item}
                     </li>
                  ))}
               </ul>
               <div className="service-actions">
                  <button
                     type="button"
                     className="text-action"
                     onClick={() => navigateToSection("contact")}
                     aria-label={fillTemplate(COPY.cta_label, {
                        title: service.title,
                     })}
                  >
                     {COPY.cta}
                     <ArrowRight
                        size={16}
                        className="action-arrow"
                        aria-hidden="true"
                     />
                  </button>
                  {related && related.count > 0 && (
                     <button
                        type="button"
                        className="text-action service-projects"
                        onClick={() => {
                           showProjects(related.view);
                           navigateToSection("projects");
                        }}
                        aria-label={fillTemplate(COPY.projects.label, {
                           projects: projectsText,
                           title: service.title,
                        })}
                     >
                        {projectsText}
                     </button>
                  )}
               </div>
            </div>
         </div>
      </GlassCard>
   );
};

export default ServiceCard;
