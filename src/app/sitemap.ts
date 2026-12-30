import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { absolute, pageSize, postPath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = listPosts();
  const archive = Array.from({ length: Math.ceil(posts.length / pageSize) },
    (_, i) => i === 0 ? "/posts" : `/posts?page=${i + 1}`);
  return ["/", "/about", "/projects", ...archive,
    ...projects.map(project => `/projects/${project.slug}`),
    ...posts.map(post => postPath(post.slug)),
  ].map(path => ({ url: absolute(path) }));
}
