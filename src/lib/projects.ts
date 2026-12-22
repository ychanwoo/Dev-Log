import catalog from "@/content/projects.json";

export type ProjectSlug = keyof typeof catalog;

export interface Project {
  slug: ProjectSlug;
  name: string;
  label: string;
  period: string;
  description: string;
  contribution: string;
  role: string;
  technologyUses: { title: string; tools: string[]; detail: string }[];
  work: { title: string; text: string; prs: number[] }[];
  problem: string;
  cause: string;
  fix: string;
  verification: string;
  repo: string;
  casePR: number;
  commits: string[];
  stack: string[];
  award?: string;
  href: string;
}

export const projects: Project[] = (Object.keys(catalog) as ProjectSlug[]).map(
  (slug) => ({ ...catalog[slug], slug })
);

export function isProjectSlug(value: unknown): value is ProjectSlug {
  return typeof value === "string" && Object.hasOwn(catalog, value);
}
