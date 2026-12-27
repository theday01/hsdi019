import type { Project } from "@/types/portfolio";
import { PROJECTS_PART_A } from "./projectsPartA";
import { PROJECTS_PART_B } from "./projectsPartB";
import { PROJECTS_PART_C } from "./projectsPartC";

export const PROJECTS: Project[] = [
  ...PROJECTS_PART_C,
  ...PROJECTS_PART_A,
  ...PROJECTS_PART_B,
];

export const ALL_PROJECT_LANGUAGES: string[] = Array.from(
  new Set(PROJECTS.flatMap((p) => p.primaryLanguages))
);
