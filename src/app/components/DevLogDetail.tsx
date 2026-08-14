"use client";

import clsx from "clsx";
import { Post } from "../types/post";

interface Props {
  post: Post;
}

export default function DevLogPageTagName({ post }: Props) {
  const tagName = Array.isArray(post.tags) ? post.tags[0] : post.tags;

  return (
    <span
      className={clsx(
        "rounded-full border border-black/10 bg-[#f5f2ed]/80 px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.08em] text-[#4d4e57] shadow-[1px_2px_0_rgba(32,32,39,0.08)]",
        tagName === "React" && "bg-[#d9e4ed]",
        tagName === "TypeScript" && "bg-[#dce7ef]",
        tagName === "HTML/CSS" && "bg-[#dfe8d6]",
        tagName === "Next.js" && "bg-[#ebe7e1]",
        !["React", "TypeScript", "HTML/CSS", "Next.js"].includes(tagName) &&
          "bg-[#e2dde6]"
      )}
    >
      {tagName}
    </span>
  );
}
