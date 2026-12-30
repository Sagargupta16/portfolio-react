import {
   getOpenSourceContributions,
   getCommunityDiscussions,
} from "@data/projects";
import { getSectionCopy } from "@data/sections";
import type {
   Project,
   ProjectFilter,
   ProjectGroup,
   OpenSourceContribution,
   CommunityDiscussion,
} from "@/types";
import { AMBER, BLUE_LIGHT, BLUE_PALE, GREEN, SKY } from "@/constants/theme";

/* Chip order. These are ids: each one's on-screen label is
   projects.filters in data/sections.json. Every chip after Featured is also
   a project group, the `group` of each record in data/projects.json. */
export const FILTERS = [
   "All",
   "Featured",
   "Agents",
   "Cloud",
   "Apps",
   "Tools",
   "Learning",
] as const satisfies readonly ProjectFilter[];

const FILTER_LABELS = getSectionCopy("projects").filters;

/** The on-screen name of a filter chip or project group. */
export const filterLabel = (filter: ProjectFilter): string =>
   FILTER_LABELS[filter];

export interface GroupColors {
   accent: string;
   gradient: string;
   /** Colour function open at its alpha slot: append e.g. `0.1)`. */
   bgAlpha: string;
   borderAlpha: string;
}

// Each gradient runs from the accent token to one deeper step of its own hue.
export const GROUP_COLORS: Record<ProjectGroup, GroupColors> = {
   Agents: {
      accent: GREEN,
      gradient: `linear-gradient(to right, ${GREEN}, #16a34a)`,
      bgAlpha: "rgb(var(--ch-green) / ",
      borderAlpha: "rgb(var(--ch-green) / ",
   },
   Cloud: {
      accent: BLUE_LIGHT,
      gradient: `linear-gradient(to right, ${BLUE_LIGHT}, #3b82f6)`,
      bgAlpha: "rgb(var(--ch-blue-light) / ",
      borderAlpha: "rgb(var(--ch-blue-light) / ",
   },
   Apps: {
      accent: SKY,
      gradient: `linear-gradient(to right, ${SKY}, #0ea5e9)`,
      bgAlpha: "rgb(var(--ch-sky) / ",
      borderAlpha: "rgb(var(--ch-sky) / ",
   },
   Tools: {
      accent: BLUE_PALE,
      gradient: `linear-gradient(to right, ${BLUE_PALE}, ${BLUE_LIGHT})`,
      bgAlpha: "rgb(var(--ch-blue-pale) / ",
      borderAlpha: "rgb(var(--ch-blue-pale) / ",
   },
   Learning: {
      accent: AMBER,
      gradient: `linear-gradient(to right, ${AMBER}, #d97706)`,
      bgAlpha: "rgb(var(--ch-amber) / ",
      borderAlpha: "rgb(var(--ch-amber) / ",
   },
};

export interface ShowcaseProject extends Project {
   /** Hand-picked: also listed under the Featured chip. */
   featured: boolean;
}

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] =
   getOpenSourceContributions();

export const COMMUNITY_DISCUSSIONS: CommunityDiscussion[] =
   getCommunityDiscussions();
