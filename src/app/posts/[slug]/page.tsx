import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUp } from "lucide-react";
import { postSlugs, readPost } from "@/lib/posts";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrism from "rehype-prism-plus";
import CodeBlock from "./CodeBlock";
import styles from "./article.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return postSlugs().map((slug) => ({ slug }));
}

export default async function DevLogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { post, content } = readPost(slug);
  const { content: mdxContent } = await compileMDX({
    source: content,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypePrism],
      },
    },
    components: {
      pre: CodeBlock,
      table: props => (
        <div className={styles.table} role="region" aria-label="본문 표" tabIndex={0}>
          <table {...props} />
        </div>
      ),
    },
  });

  return (
    <article className="mx-auto max-w-6xl px-gutter pb-section pt-7 sm:pt-10">
      <Link href="/posts" className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-track">
        <ArrowLeft size={17} aria-hidden="true" /> 전체 글
      </Link>
      <header className="mb-10 grid items-center gap-7 border-b border-ink/30 pb-9 pt-6 sm:mb-14 sm:grid-cols-[minmax(0,1fr)_32%] sm:gap-12 sm:py-12">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {post.tags.map(tag => (
              <Link key={tag} href={"/posts?tag=" + encodeURIComponent(tag)}
                className="py-2 font-semibold text-track hover:underline">{tag}</Link>
            ))}
            <time className="font-mono text-xs text-muted" dateTime={post.date}>{post.date}</time>
          </div>
          <h1 className="display-font text-balance text-4xl leading-tight tracking-tight lg:text-6xl">{post.title}</h1>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-xl bg-mist sm:aspect-[4/3]">
          <Image src={post.image} alt="" fill priority sizes="(min-width: 640px) 32vw, 100vw" className="object-cover" />
        </div>
      </header>
      <div className={styles.body + " prose mx-auto max-w-[44rem] sm:prose-lg prose-headings:font-medium"}>
        {mdxContent}
      </div>
      <footer className="mx-auto mt-16 flex max-w-[44rem] justify-between border-t border-ink/30 pt-5 text-sm">
        <Link href="/posts" className="inline-flex min-h-11 items-center gap-2 hover:text-track">
          <ArrowLeft size={17} aria-hidden="true" /> 전체 글
        </Link>
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-track">
          맨 위로 <ArrowUp size={17} aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}
