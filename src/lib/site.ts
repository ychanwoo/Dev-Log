import type { Metadata } from "next";
import type { Post } from "@/types/post";

export const origin = "https://youngchan-woo.vercel.app";
export const siteName = "Youngchan Woo — Dev Log";
export const author = "우영찬";
export const absolute = (path: string) => new URL(path, origin).href;
export const postPath = (slug: string) => "/posts/" + encodeURIComponent(slug);
export const pageSize = 9;

type Preview = {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  article?: Post;
  noIndex?: boolean;
};

export function preview({ path, title, description, image, imageAlt, article, noIndex }: Preview): Metadata {
  const url = absolute(path);
  const images = [{
    url: absolute(image),
    alt: imageAlt ?? title,
    ...(image.startsWith("/og/") && { width: 1200, height: 630 }),
  }];
  const shareTitle = path === "/" ? title : title + " | Youngchan Woo";
  return {
    title,
    description,
    alternates: { canonical: url, types: { "application/rss+xml": absolute("/rss.xml") } },
    ...(noIndex && { robots: { index: false, follow: true } }),
    openGraph: {
      title: shareTitle, description, url, siteName, locale: "ko_KR", images,
      ...(article
        ? { type: "article", publishedTime: article.date, tags: article.tags, authors: [absolute("/about")] }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
