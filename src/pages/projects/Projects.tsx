import {
   useState,
   useMemo,
   useDeferredValue,
   useEffect,
   useRef,
   useSyncExternalStore,
   type CSSProperties,
} from "react";
import { motion, type Variants } from "motion/react";
import { Search, X } from "lucide-react";
import {
   getAllProjects,
   getFeaturedProjects,
   getSpotlightProjectId,
} from "@data/projects";
import { getSectionCopy } from "@data/sections";
import {
   BLUE,
   DURATION,
   EASING,
   MONO_FONT,
   TEXT_SECONDARY,
   MAX_WIDTH,
} from "@/constants/theme";
import PageSection from "@components/layout/PageSection";
import useMotionPreference from "@hooks/useMotionPreference";
import useSectionNavigation from "@hooks/useSectionNavigation";
import useBreakpoint from "@hooks/useBreakpoint";
import useScrollAnchor from "@hooks/useScrollAnchor";
import type { ProjectFilter } from "@/types";
import { fillTemplate } from "@utils/fillTemplate";
import { parseProjectDate } from "@utils/projectMetadata";
import { projectsWithSkill } from "@utils/projectSkills";
import {
   INITIAL_PROJECT_VIEW,
   readProjectView,
   showProjects,
   subscribeProjectView,
   type ProjectView,
} from "@utils/projectView";
import {
   projectSlug,
   readLocationHref,
   readProjectParam,
   subscribeProjectLocation,
   writeProjectParam,
} from "@utils/projectLink";
import { FILTERS, filterLabel } from "./projectConstants";
import type { ShowcaseProject } from "./projectConstants";
import ProjectGrid from "./ProjectGrid";
import OpenSourceBanner from "./OpenSourceBanner";
import ProjectModal from "./ProjectModal";
import "./projects.css";

// The chips inherit the section's hidden/visible state, so they reveal when
// the filter bar scrolls in rather than when the lazy chunk mounts.
const filterBarVariants: Variants = {
   hidden: {},
   visible: { transition: { staggerChildren: 0.04 } },
};

const filterChipVariants: Variants = {
   hidden: { opacity: 0, y: 16 },
   visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION.default, ease: EASING.cinematic },
   },
};

const CHIP_RADIUS = 12;
const ACTIVE_LABEL = "rgb(var(--ch-white))";

// Every chip shares this geometry; only the sliding pill marks the active one,
// so the bar never reflows when the selection changes.
const CHIP_STYLE: CSSProperties = {
   position: "relative",
   display: "inline-flex",
   alignItems: "center",
   gap: 8,
   minHeight: 44,
   borderRadius: CHIP_RADIUS,
   fontSize: 13,
   fontFamily: MONO_FONT,
   fontWeight: 500,
   cursor: "pointer",
   border: "1px solid rgb(var(--ch-white) / 0.06)",
   background: "rgb(var(--ch-white) / 0.03)",
   transition: "color 0.2s ease",
};

// The pill covers the 1px border so the active chip reads as a solid fill.
const PILL_STYLE: CSSProperties = {
   position: "absolute",
   inset: -1,
   borderRadius: CHIP_RADIUS,
   background: BLUE,
};

const PILL_SPRING = { type: "spring", stiffness: 500, damping: 40 } as const;
const TAP = { scale: 0.97 };

// The chip group is a fieldset for its group semantics; this drops the
// browser's fieldset frame so it lays out exactly like the old div.
const FIELDSET_RESET: CSSProperties = { border: 0, margin: 0, padding: 0 };

// Every project, in "All" order. Featured is a pick on top of the groups, so
// a featured project shows under its own group as well.
const FEATURED = new Set(getFeaturedProjects());
const PROJECTS: ShowcaseProject[] = getAllProjects().map((project) => ({
   ...project,
   featured: FEATURED.has(project),
}));

const projectsIn = (filter: ProjectFilter): ShowcaseProject[] => {
   if (filter === "All") return [...PROJECTS];
   if (filter === "Featured") return PROJECTS.filter((p) => p.featured);
   return PROJECTS.filter((p) => p.group === filter);
};

const shownIn = ({ filter, skill }: ProjectView): ShowcaseProject[] => {
   if (!skill) return projectsIn(filter);
   const ids = new Set(projectsWithSkill(skill).map(({ id }) => id));
   return PROJECTS.filter(({ id }) => ids.has(id));
};

// Phones stack the cards one per row, so a list opens with the first few.
const PHONE_CARDS = 4;

// Counts per filter -- drive both the badge text and the "hide empty" rule.
// Typed by the filter union, so a misspelt or missing chip fails to compile.
const COUNTS: Record<ProjectFilter, number> = {
   All: PROJECTS.length,
   Featured: projectsIn("Featured").length,
   Agents: projectsIn("Agents").length,
   Cloud: projectsIn("Cloud").length,
   Apps: projectsIn("Apps").length,
   Tools: projectsIn("Tools").length,
   Learning: projectsIn("Learning").length,
};

// Skip groups with zero items so the filter bar never shows dead options.
// "All" is kept even at zero so the bar still renders with a fallback.
const VISIBLE_FILTERS = FILTERS.filter((f) => f === "All" || COUNTS[f] > 0);

const PROJECTS_BY_SLUG = new Map(
   PROJECTS.map((project) => [projectSlug(project.title), project]),
);
const openProject = (project: ShowcaseProject) =>
   writeProjectParam(projectSlug(project.title));
const closeProject = () => writeProjectParam(null);

const Projects = () => {
   const { reducedMotion } = useMotionPreference();
   const { navigateToSection } = useSectionNavigation();
   const { isMobile } = useBreakpoint();
   const view = useSyncExternalStore(subscribeProjectView, readProjectView);
   const { filter: activeFilter, skill, query } = view;
   // "Show all" holds for the view it was pressed in; any other one starts short.
   const [expandedView, setExpandedView] = useState<ProjectView | null>(null);
   const expanded = expandedView === view;
   const holdScroll = useScrollAnchor("projects");
   const { title, subtitle, search } = getSectionCopy("projects");
   // The grid filters on a deferred copy of the query, so the input stays
   // responsive while over 50 layout-animated cards re-measure in a
   // background render that the next keystroke can interrupt.
   const deferredQuery = useDeferredValue(query);
   const searchRef = useRef<HTMLInputElement>(null);
   const initialChipRef = useRef<HTMLButtonElement>(null);
   // Flips on the first filter change: cards mounted afterwards enter with the
   // short swap rise instead of the taller first-scroll reveal.
   const hasFiltered = view !== INITIAL_PROJECT_VIEW;
   const href = useSyncExternalStore(
      subscribeProjectLocation,
      readLocationHref,
   );
   const address = new URL(href);
   const slug = readProjectParam(address);
   const selectedProject = slug ? (PROJECTS_BY_SLUG.get(slug) ?? null) : null;
   const locationCheckedRef = useRef(false);
   useEffect(() => {
      const firstCheck = !locationCheckedRef.current;
      locationCheckedRef.current = true;
      if (slug === null) return;
      if (!selectedProject) {
         writeProjectParam(null);
      } else if (firstCheck && address.hash !== "#projects") {
         // Repair the legacy link the page loaded with, then scroll to its
         // project. A later fragment change (an edited hash, an old history
         // entry) is the visitor's navigation, so it is left as it is.
         writeProjectParam(slug);
         navigateToSection("projects");
      }
   }, [slug, address.hash, selectedProject, navigateToSection]);

   const spotlightProjectId =
      activeFilter === "Featured" && !skill && !deferredQuery.trim()
         ? getSpotlightProjectId()
         : null;

   const shownProjects = useMemo(
      () =>
         shownIn({ filter: activeFilter, skill, query: "" }).sort(
            (a, b) =>
               parseProjectDate(b.date).getTime() -
               parseProjectDate(a.date).getTime(),
         ),
      [activeFilter, skill],
   );

   const filteredProjects = useMemo(() => {
      const terms = deferredQuery.trim().toLowerCase().split(/\s+/);
      const matches = shownProjects.filter((project) => {
         const text = [
            project.title,
            project.description,
            ...project.tools_tech,
         ]
            .join(" ")
            .toLowerCase();
         return terms.every((term) => text.includes(term));
      });
      const spotlight = matches.find(
         (project) => project.id === spotlightProjectId,
      );
      return spotlight
         ? [spotlight, ...matches.filter((project) => project !== spotlight)]
         : matches;
   }, [shownProjects, deferredQuery, spotlightProjectId]);

   const hasSpotlight = filteredProjects.some(
      (project) => project.id === spotlightProjectId,
   );

   // A search shows every match: the visitor is already looking for one.
   const collapsible =
      isMobile &&
      !deferredQuery.trim() &&
      filteredProjects.length > PHONE_CARDS + 1;
   const collapsed = collapsible && !expanded;
   const gridProjects = useMemo(
      () =>
         collapsed ? filteredProjects.slice(0, PHONE_CARDS) : filteredProjects,
      [collapsed, filteredProjects],
   );

   const clearSearch = () => {
      showProjects({ filter: activeFilter, skill });
      searchRef.current?.focus();
   };

   // One element per deferred result, so a keystroke's urgent render reuses
   // it and skips the grid until the deferred filter has caught up.
   const projectGrid = useMemo(
      () => (
         <ProjectGrid
            projects={gridProjects}
            spotlightProjectId={spotlightProjectId}
            hasFiltered={hasFiltered}
            onOpenProject={openProject}
         />
      ),
      [gridProjects, spotlightProjectId, hasFiltered],
   );

   return (
      <PageSection id="projects" title={title} subtitle={subtitle}>
         <div style={{ maxWidth: MAX_WIDTH, margin: "0 auto" }}>
            <motion.div
               className="project-toolbar"
               variants={filterBarVariants}
            >
               <fieldset
                  className="project-filters"
                  aria-label={search.filter_label}
                  style={FIELDSET_RESET}
               >
                  {VISIBLE_FILTERS.map((filter) => {
                     const isActive = !skill && activeFilter === filter;
                     const count = COUNTS[filter];
                     const label = filterLabel(filter);
                     return (
                        <motion.button
                           key={filter}
                           type="button"
                           onClick={() => showProjects({ filter, query })}
                           style={{
                              ...CHIP_STYLE,
                              color: isActive ? ACTIVE_LABEL : TEXT_SECONDARY,
                           }}
                           variants={filterChipVariants}
                           whileTap={TAP}
                           ref={
                              filter === INITIAL_PROJECT_VIEW.filter
                                 ? initialChipRef
                                 : undefined
                           }
                           aria-pressed={isActive}
                           aria-controls="project-results"
                           aria-label={fillTemplate(
                              count === 1
                                 ? search.filter_count_one
                                 : search.filter_count_many,
                              { filter: label, count },
                           )}
                        >
                           {isActive && (
                              <motion.span
                                 layoutId="project-filter"
                                 aria-hidden="true"
                                 style={PILL_STYLE}
                                 transition={PILL_SPRING}
                              />
                           )}
                           <span style={{ position: "relative" }}>{label}</span>
                           <span
                              aria-hidden="true"
                              style={{
                                 position: "relative",
                                 fontFamily: MONO_FONT,
                                 fontSize: 11,
                                 fontWeight: 600,
                                 opacity: 0.65,
                                 padding: "1px 6px",
                                 borderRadius: 6,
                                 background: isActive
                                    ? "rgb(var(--ch-black) / 0.18)"
                                    : "rgb(var(--ch-white) / 0.06)",
                                 transition: "background-color 0.2s ease",
                                 // Use tabular digits so 1-digit and 2-digit counts
                                 // don't shift the button width during filter swaps.
                                 fontVariantNumeric: "tabular-nums",
                              }}
                           >
                              {count}
                           </span>
                        </motion.button>
                     );
                  })}
                  {skill && (
                     <button
                        type="button"
                        className="project-skill"
                        aria-label={fillTemplate(search.skill_remove, {
                           skill,
                        })}
                        onClick={() => {
                           // This button goes away; keep the focus in the row.
                           initialChipRef.current?.focus();
                           showProjects({ query });
                        }}
                     >
                        {skill}
                        <X size={14} aria-hidden="true" />
                     </button>
                  )}
               </fieldset>
               <div className="project-search">
                  <Search size={18} aria-hidden="true" />
                  <input
                     ref={searchRef}
                     type="text"
                     inputMode="search"
                     enterKeyHint="search"
                     name="project-search"
                     value={query}
                     onChange={(event) => {
                        showProjects({
                           filter: activeFilter,
                           skill,
                           query: event.target.value,
                        });
                     }}
                     onKeyDown={(event) => {
                        if (event.key === "Escape") clearSearch();
                     }}
                     placeholder={search.placeholder}
                     aria-label={search.label}
                     aria-describedby="project-result-count"
                     aria-controls="project-results"
                     autoComplete="off"
                     spellCheck={false}
                  />
                  {query && (
                     <button
                        type="button"
                        className="project-action"
                        aria-label={search.clear}
                        onClick={clearSearch}
                     >
                        <X size={16} aria-hidden="true" />
                     </button>
                  )}
               </div>
            </motion.div>

            <div className="project-results-summary">
               <span id="project-result-count" role="status" aria-live="polite">
                  {fillTemplate(search.summary, {
                     shown: gridProjects.length,
                     total: skill ? shownProjects.length : COUNTS[activeFilter],
                  })}
               </span>
               <span>
                  {hasSpotlight ? search.order_spotlight : search.order_newest}
               </span>
            </div>

            {/* Card grid with animated covers */}
            {filteredProjects.length ? (
               projectGrid
            ) : (
               <motion.div
                  className="project-empty"
                  id="project-results"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: EASING.cinematic }}
               >
                  <h3>{search.empty_title}</h3>
                  <p>
                     {fillTemplate(search.empty_body, { total: COUNTS.All })}
                  </p>
                  <button
                     type="button"
                     className="btn-outline"
                     onClick={() => {
                        showProjects({ filter: "All" });
                        searchRef.current?.focus();
                     }}
                  >
                     {search.reset}
                  </button>
               </motion.div>
            )}

            {collapsible && (
               <div className="project-more">
                  <button
                     type="button"
                     className="btn-outline"
                     aria-expanded={expanded}
                     aria-controls="project-results"
                     onClick={(event) => {
                        if (expanded) holdScroll(event.currentTarget);
                        setExpandedView(expanded ? null : view);
                     }}
                  >
                     {expanded
                        ? search.show_less
                        : fillTemplate(search.show_all, {
                             count: filteredProjects.length,
                          })}
                  </button>
               </div>
            )}

            {/* Open Source Contributions Banner */}
            <OpenSourceBanner />
         </div>

         <ProjectModal project={selectedProject} onClose={closeProject} />
      </PageSection>
   );
};

export default Projects;
