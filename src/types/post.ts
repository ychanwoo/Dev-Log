import type { ProjectSlug } from "@/lib/projects";

export interface Post {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  series?: string;
  position: number;
  projectSlug?: ProjectSlug;
  image: string;
}
