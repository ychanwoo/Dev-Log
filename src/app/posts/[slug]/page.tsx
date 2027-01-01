import { absolute, author, postPath, preview } from "@/lib/site";
import StructuredData from "@/components/StructuredData";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUp } from "lucide-react";
import { relatedPosts } from "@/lib/discovery.mjs";
import { listPosts, postSlugs, readPost } from "@/lib/posts";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import ZoomImage from "./ZoomImage";
import CodeBlock from "./CodeBlock";
import styles from "./article.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return postSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { post } = readPost((await params).slug);
  return preview({
    title: post.title, description: post.description, image: post.image,
    path: postPath(post.slug), article: post,
  });
}

function PostImage({ alt, ...props }: React.ComponentPropsWithoutRef<"img">) {
  return (
    <ZoomImage>
      {/* MDX images can have arbitrary intrinsic dimensions. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...props} alt={alt?.trim() || "본문 그림"} loading="lazy" />
    </ZoomImage>
  );
}

export default async function DevLogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { post, content } = readPost(slug);
  const all = listPosts();
  const chapters = post.series ? all.filter(item => item.series === post.series)
    .sort((a, b) => a.position - b.position) : [];
  const related = relatedPosts(all, post);
  const { content: mdxContent } = await compileMDX({
    source: content,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
    components: {
      pre: CodeBlock,
      img: PostImage,
      PostImage,
      table: props => (
        <div className={styles.table} role="region" aria-label="본문 표" tabIndex={0}>
          <table {...props} />
        </div>
      ),
    },
  });

  return (
    <article className="mx-auto max-w-6xl px-gutter pb-section pt-7 sm:pt-10">
      <div className="flex items-center justify-between gap-3 border-b border-ink/25 pb-2">
        <Link href="/posts" className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-track">
          <ArrowLeft size={17} aria-hidden="true" /> 전체 글
        </Link>
        <time className="font-mono text-xs text-muted" dateTime={post.date}>{post.date}</time>
      </div>
      <StructuredData data={{
        "@type": "BlogPosting", headline: post.title, description: post.description,
        datePublished: post.date, image: absolute(post.image), mainEntityOfPage: absolute(postPath(slug)),
        author: { "@type": "Person", name: author, url: absolute("/about") },
      }} />
      <header className="mb-8 grid items-center gap-6 border-b border-ink/25 pb-7 pt-5 sm:mb-12 sm:grid-cols-[minmax(0,1fr)_32%] sm:gap-12 sm:py-10">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {post.tags.map(tag => (
              <Link key={tag} href={"/posts?tag=" + encodeURIComponent(tag)}
                className="py-2 font-semibold text-track hover:underline">{tag}</Link>
            ))}
          </div>
          <h1 className="display-font text-balance text-[1.75rem] leading-tight tracking-tight lg:text-[2.5rem]">{post.title}</h1>
          {post.subtitle && (
            <p className="mt-3 max-w-prose text-pretty text-[0.9375rem] leading-relaxed text-muted sm:text-base">
              {post.subtitle}
            </p>
          )}
        </div>
        <div className="relative aspect-video overflow-hidden rounded-sm bg-mist">
          <ZoomImage original={post.image}>
            <Image src={post.image} alt={post.title + " 대표 이미지"} fill priority sizes="(min-width: 640px) 32vw, 100vw" className="object-contain" />
          </ZoomImage>
        </div>
      </header>
      <div className={styles.body + " prose mx-auto max-w-[44rem] prose-headings:font-medium"}>
        {mdxContent}
      </div>
      {post.series && (
        <nav id="series" aria-label="시리즈 목차" className="mx-auto mt-16 max-w-[44rem] border-y border-ink/30 py-7">
          <p className="eyebrow text-track">Series · {post.position} / {chapters.length}</p>
          <h2 className="display-font my-3 text-2xl">
            <Link className="hover:underline" href={"/posts?series=" + encodeURIComponent(post.series)}>{post.series}</Link>
          </h2>
          <ol className="list-inside list-decimal marker:font-mono marker:text-muted">
            {chapters.map(item => (
              <li key={item.slug} className="py-2.5">
                {item.slug === slug
                  ? <span aria-current="page" className="font-semibold text-track">{item.title} · 읽는 중</span>
                  : <Link className="py-2 hover:underline" href={"/posts/" + item.slug}>{item.title}</Link>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      {related.length > 0 && (
        <section id="related" aria-labelledby="related-title" className="mx-auto mt-10 max-w-[44rem]">
          <h2 id="related-title" className="display-font mb-4 text-2xl">관련 글</h2>
          {related.map(item => (
            <Link key={item.slug} href={"/posts/" + item.slug}
              className="flex items-center gap-4 border-b border-ink/20 py-4 hover:text-track">
              <Image src={item.image} width={96} height={64} alt="" className="h-14 w-20 shrink-0 rounded-md object-cover sm:h-16 sm:w-24" />
              <span className="min-w-0 break-words font-medium">
                <span className="mb-1 block text-xs text-muted">{item.tags.join(" · ")} · {item.date}</span>
                {item.title}
              </span>
            </Link>
          ))}
        </section>
      )}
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
