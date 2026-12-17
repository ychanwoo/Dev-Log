import type { ProjectSlug } from "@/lib/projects";

export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  projectSlug?: ProjectSlug;
  image: string;
}
