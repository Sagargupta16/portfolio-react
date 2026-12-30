import type {
   CommunityDiscussion,
   OpenSourceContribution,
   Project,
   ProjectsFile,
} from "@/types";
import projectsData from "../../data/projects.json";
import { listProjects } from "./projectLists";

const projects = projectsData as ProjectsFile;

export const getSpotlightProjectId = (): number | null =>
   projects.spotlight_project_id ?? null;
export const getFeaturedProjects = (): Project[] => projects.featured_projects;
export const getOpenSourceContributions = (): OpenSourceContribution[] =>
   projects.open_source_contributions ?? [];
export const getCommunityDiscussions = (): CommunityDiscussion[] =>
   projects.community_discussions ?? [];

const allProjects = listProjects(projects);

export const getAllProjects = (): Project[] => allProjects;
