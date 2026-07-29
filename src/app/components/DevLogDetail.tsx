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
        "border border-black/10 bg-[#f5f2ed] px-2.5 py-1 text-[11px] tracking-wide text-[#4d4e57]",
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
