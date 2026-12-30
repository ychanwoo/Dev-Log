import { rss } from "@/lib/feed.mjs";
import { listPosts } from "@/lib/posts";
import { absolute, origin, postPath, siteName } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const entries = listPosts().map(post => ({ ...post, url: absolute(postPath(post.slug)) }));
  return new Response(rss(origin, siteName, entries), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
