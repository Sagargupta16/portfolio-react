/* What the Projects section is showing: a group chip or one skill, plus the
   search text. It lives outside the component because Skills and Focus Areas
   set it from their own chunks before Projects has mounted. */
import type { ProjectFilter } from "@/types";

export interface ProjectView {
   filter: ProjectFilter;
   /** One skill instead of a group; set by the chips in Skills. */
   skill: string | null;
   query: string;
}

export const INITIAL_PROJECT_VIEW: ProjectView = {
   filter: "Featured",
   skill: null,
   query: "",
};

let view = INITIAL_PROJECT_VIEW;
const listeners = new Set<() => void>();

export const readProjectView = () => view;

export const subscribeProjectView = (notify: () => void) => {
   listeners.add(notify);
   return () => {
      listeners.delete(notify);
   };
};

/** Anything not named goes back to its initial value. */
export const showProjects = (next: Partial<ProjectView>) => {
   view = { ...INITIAL_PROJECT_VIEW, ...next };
   for (const notify of listeners) notify();
};
