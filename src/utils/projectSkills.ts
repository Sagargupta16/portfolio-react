/* Which projects use a skill, read from each project's tech list. Whole words
   only, so "R" never matches "React" and "Go" never matches "GitOps". */
import { getAllProjects } from "@data/projects";
import type { Project } from "@/types";
import { escapeRegExp } from "./escapeRegExp";

/** "Model Context Protocol (MCP)" -> its name alone; "Pandas / NumPy" -> both. */
const namesOf = (skill: string) =>
   skill.replace(/ \([^)]*\)$/, "").split(" / ");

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
