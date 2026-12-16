import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Post } from "@/types/post";

const directory = path.join(process.cwd(), "src/content/posts");

export function postSlugs() {
  return fs.readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -4));
}

export function readPost(slug: string) {
  const source = fs.readFileSync(path.join(directory, `${slug}.mdx`), "utf8");
  const { data, content } = matter(source);
  const post: Post = {
    slug,
    title: data.title,
    date: data.date,
    tags: data.tags,
    image: data.image,
  };
  return { post, content };
}
