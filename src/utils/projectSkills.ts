/* Which projects use a skill, read from each project's tech list. Whole words
   only, so "R" never matches "React" and "Go" never matches "GitOps". */
import { getAllProjects } from "@data/projects";
import type { Project } from "@/types";
import { escapeRegExp } from "./escapeRegExp";

/** What the projects call a skill, where that differs from data/skills.json. */
const ALIASES: Record<string, string> = {
   "Chrome Extensions": "Chrome Extension",
   "Express.js": "Express",
   "Model Context Protocol (MCP)": "MCP",
   PostgreSQL: "Postgres",
   RCPs: "Resource Control Policies",
   SCPs: "Service Control Policies",
};

/** "Feast (Feature Store)" -> its name alone; "Pandas / NumPy" -> both. */
const namesOf = (skill: string) => {
   const names = skill.replace(/ \([^)]*\)$/, "").split(" / ");
   return skill in ALIASES ? [...names, ALIASES[skill]] : names;
};

const usesSkill = (skill: string) => {
   const pattern = new RegExp(
      `(?<![A-Za-z0-9])(?:${namesOf(skill).map(escapeRegExp).join("|")})(?![A-Za-z0-9])`,
      "i",
   );
   return (project: Project) =>
      project.tools_tech.some((tool) => pattern.test(tool));
};

export const projectsWithSkill = (skill: string): Project[] =>
   getAllProjects().filter(usesSkill(skill));
