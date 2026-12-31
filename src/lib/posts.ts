import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { isProjectSlug, type ProjectSlug } from "@/lib/projects";
import type { Post } from "@/types/post";

import reading from "@/content/reading.json";

const paths = new Map(Object.entries(reading).flatMap(([category, group]) =>
  Object.entries(group).flatMap(([series, slugs]) =>
    slugs.map((slug, index) => [slug, { category, series, position: index + 1 }] as const)
  )
));

const directory = path.join(process.cwd(), "src/content/posts");

export function postSlugs() {
  return fs.readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -4));
}

export function readPost(slug: string) {
  const source = fs.readFileSync(path.join(directory, `${slug}.mdx`), "utf8");
  const { data, content } = matter(source);
  const { projectSlug } = data;
  if (projectSlug !== undefined && !isProjectSlug(projectSlug)) {
    throw new Error(`${slug}.mdx: unknown projectSlug "${projectSlug}"`);
  }

  const post: Post = {
    slug,
    ...(paths.get(slug) ?? { category: data.category || "기타", position: 0 }),
    title: data.title,
    subtitle: data.subtitle,
    description: data.description || `${data.title} — 우영찬의 ${data.category || "학습"} 기록입니다.`,
    date: data.date,
    tags: Array.isArray(data.tags) ? data.tags : [data.tags],
    projectSlug,
    image: data.image,
  };
  return { post, content };
}

export function listPosts(projectSlug?: ProjectSlug): Post[] {
  return postSlugs()
    .map((slug) => readPost(slug).post)
    .filter((post) => projectSlug === undefined || post.projectSlug === projectSlug)
    .sort((a, b) => b.date.localeCompare(a.date));
}
