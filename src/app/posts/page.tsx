import { listPosts } from "@/lib/posts";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Pagination from "@/components/Pagination";

export const metadata = {
  title: "학습 기록",
  description: "AI와 빅데이터 전공 공부, 웹 기술의 원리와 프로젝트 문제 해결 과정을 정리한 우영찬의 학습 기록입니다.",
};

export default async function DevLogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; tag?: string }>;
}) {
  const { page, tag } = await searchParams;
  const all = listPosts();
  const tags = [...new Set(all.flatMap(post => post.tags))];
  const filtered = tag ? all.filter(post => post.tags.includes(tag)) : all;
  const pageSize = 9;
  const pages = Math.ceil(filtered.length / pageSize);
  const requested = Number(page);
  const current = Number.isSafeInteger(requested) && requested > 0 && requested <= pages ? requested : 1;
  const start = (current - 1) * pageSize;
  const posts = filtered.slice(start, start + pageSize);

  return (
    <div className="mx-auto max-w-7xl px-gutter py-section">
      <header className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/40 pb-7">
        <div>
          <p className="eyebrow mb-3 text-track" lang="en">Study notes</p>
          <h1 className="display-font text-6xl tracking-tight sm:text-8xl">Dev Log<span className="text-track">.</span></h1>
        </div>
        <p className="max-w-sm leading-7 text-muted">
          전공 수업에서 익힌 개념과 프로젝트에서 마주친 문제를 어떻게 풀었는지 기록합니다.
        </p>
      </header>
      <nav className="my-6 flex flex-wrap items-center gap-x-5 gap-y-1 sm:mb-10" aria-label="글 주제">
        {["", ...tags].map(name => {
          const active = name === (tag || "");
          return (
            <Link key={name} aria-current={active ? "page" : undefined}
              href={name ? "/posts?tag=" + encodeURIComponent(name) : "/posts"}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-track aria-current:font-bold aria-current:text-track">
              {name || "전체"}
              <span className="font-mono text-xs">{name ? all.filter(p => p.tags.includes(name)).length : all.length}</span>
            </Link>
          );
        })}
      </nav>
      <section aria-label="학습 기록 목록" className="grid gap-x-10 sm:grid-cols-2">
        {posts.map((post, index) => {
          const lead = current === 1 && index === 0;
          return (
            <article key={post.slug} className={lead ? "mb-8 sm:col-span-2 sm:mb-14" : "border-t border-ink/20 py-6 sm:py-9"}>
              <Link href={"/posts/" + post.slug} className={lead
                ? "group grid items-center gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-14"
                : "group grid grid-cols-[minmax(0,1fr)_30%] items-center gap-4 sm:gap-6"}>
                <div className={lead
                  ? "relative aspect-video overflow-hidden rounded-xl bg-mist"
                  : "relative order-last aspect-square overflow-hidden rounded-lg bg-mist lg:aspect-[4/3]"}>
                  <Image src={post.image} alt="" fill priority={lead}
                    sizes={lead ? "(min-width: 1024px) 54vw, 100vw" : "(min-width: 640px) 15vw, 30vw"}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                </div>
                <div className="min-w-0">
                  {lead && <p className="eyebrow mb-4 text-track" lang="en">Latest note</p>}
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                    <span className="font-medium text-track">{post.tags.join(" · ")}</span>
                    <time dateTime={post.date} className="font-mono">{post.date}</time>
                  </p>
                  <h2 className={"display-font mt-3 text-balance leading-snug tracking-tight group-hover:text-track " +
                    (lead ? "text-4xl sm:text-5xl" : "text-xl lg:text-3xl")}>
                    {post.title}
                  </h2>
                  {lead && <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                    글 읽기 <ArrowUpRight size={17} aria-hidden="true" />
                  </span>}
                </div>
              </Link>
            </article>
          );
        })}
        {!posts.length && <p className="py-10 text-muted">해당 주제의 글이 없습니다. <Link className="underline" href="/posts">전체 글 보기</Link></p>}
      </section>
      <Pagination currentPage={current} totalPage={pages} />
    </div>
  );
}
