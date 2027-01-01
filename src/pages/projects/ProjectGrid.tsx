import { memo, type PointerEvent } from "react";
import { AnimatePresence } from "motion/react";
import type { ShowcaseProject } from "./projectConstants";
import ProjectCard from "./ProjectCard";

interface ProjectGridProps {
   projects: ShowcaseProject[];
   spotlightProjectId: number | null;
   /** True once the filter has changed: later cards mount as swap entries. */
   hasFiltered: boolean;
   onOpenProject: (project: ShowcaseProject) => void;
}

// One delegated listener for the whole grid: the card under a mouse pointer gets
// --mx/--my, which the .project-card::before border light follows (CSS).
const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
   if (event.pointerType !== "mouse") return;
   const card = (event.target as HTMLElement).closest<HTMLElement>(
      ".project-card",
   );
   if (!card) return;
   const box = card.getBoundingClientRect();
   card.style.setProperty("--mx", `${event.clientX - box.left}px`);
   card.style.setProperty("--my", `${event.clientY - box.top}px`);
};

/**
 * Responsive card grid: 1 column on phones, 2 on tablet, 3 on wide desktop.
 * On a filter change popLayout lifts the leaving cards out of the flow, the
 * survivors glide to their new slots and the newcomers rise into the gaps.
 * Memoized: Projects passes memoized props, so a search keystroke's urgent
 * render skips the grid until the deferred filter result changes. Cards are
 * memoized too: onOpen is the stable handler itself (each card passes its own
 * project back), and layoutKey names the list and spotlight, so a card
 * re-measures its slot only when the list changes, not on any other render.
 */
const ProjectGrid = ({
   projects,
   spotlightProjectId,
   hasFiltered,
   onOpenProject,
}: ProjectGridProps) => {
   const ids = projects.map((project) => project.id).join(",");
   const layoutKey = `${spotlightProjectId}:${ids}`;
   // The spotlight fills the first row; a last card with no neighbours in the
   // three-column grid lies across its row instead of leaving it empty.
   const hasSpotlight = projects.some(({ id }) => id === spotlightProjectId);
   const loneLast = (projects.length - (hasSpotlight ? 1 : 0)) % 3 === 1;

   return (
      <div
         className="project-grid"
         id="project-results"
         onPointerMove={trackPointer}
      >
         <AnimatePresence mode="popLayout">
            {projects.map((project, idx) => (
               <ProjectCard
                  key={project.id}
                  data={project}
                  index={idx}
                  entering={hasFiltered}
                  spotlight={project.id === spotlightProjectId}
                  wide={loneLast && idx === projects.length - 1}
                  layoutKey={layoutKey}
                  onOpen={onOpenProject}
               />
            ))}
         </AnimatePresence>
      </div>
   );
};

export default memo(ProjectGrid);
