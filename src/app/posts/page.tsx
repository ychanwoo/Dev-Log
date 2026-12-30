import { pageSize, preview } from "@/lib/site";
import { findPosts } from "@/lib/discovery.mjs";
import { listPosts, readPost } from "@/lib/posts";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Rss, Search } from "lucide-react";
import Pagination from "@/components/Pagination";

type ArchiveProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

function pageNumber(raw: string, count: number) {
  const n = Number(raw);
  return Number.isSafeInteger(n) && n > 0 && n <= Math.ceil(count / pageSize) ? n : 1;
}

export async function generateMetadata({ searchParams }: ArchiveProps) {
  const params = await searchParams;
  const filtered = ["q", "tag", "category", "series"].some(key => Boolean(params[key]));
  const raw = params.page;
  const page = !filtered && typeof raw === "string" ? pageNumber(raw, listPosts().length) : 1;
  return preview({
    title: page === 1 ? "학습 기록" : `학습 기록 · ${page}페이지`,
    description: "AI와 빅데이터 전공 공부, 웹 기술의 원리와 프로젝트 문제 해결 과정을 정리한 우영찬의 학습 기록입니다.",
    image: "/og/posts.png", path: page === 1 ? "/posts" : `/posts?page=${page}`,
    noIndex: filtered || (raw !== undefined && raw !== String(page)),
  });
}

export default async function DevLogPage({ searchParams }: ArchiveProps) {
  const params = await searchParams;
  const value = (key: string) => {
    const raw = params[key];
    return (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  };
  const q = value("q");
  const category = value("category");
  const tag = value("tag");
  const series = value("series");
  const all = listPosts();
  const filters = [
    { name: "category", label: "카테고리", selected: category, options: all.map(p => p.category) },
    { name: "tag", label: "태그", selected: tag, options: all.flatMap(p => p.tags) },
    { name: "series", label: "시리즈", selected: series, options: all.flatMap(p => p.series ?? []) },
  ];
  const filtered = findPosts(all, { q, category, tag, series }, slug => readPost(slug).content);
  const searching = Boolean(q || category || tag || series);
  const pages = Math.ceil(filtered.length / pageSize);
  const current = pageNumber(value("page"), filtered.length);
  const start = (current - 1) * pageSize;
  const posts = filtered.slice(start, start + pageSize);

  return (
    <div className="mx-auto max-w-7xl px-gutter py-section">
      <header className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/40 pb-7">
        <div>
          <p className="eyebrow mb-3 text-track" lang="en">Study notes</p>
          <h1 className="display-font text-6xl tracking-tight sm:text-8xl">Dev Log<span className="text-track">.</span></h1>
        </div>
        <div className="max-w-sm">
          <p className="leading-7 text-muted">전공 수업에서 익힌 개념과 프로젝트에서 마주친 문제를 어떻게 풀었는지 기록합니다.</p>
          <a href="/rss.xml" type="application/rss+xml" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-track underline-offset-4 hover:underline">
            <Rss aria-hidden="true" size={16} /> RSS 구독
          </a>
        </div>
      </header>
      <form action="/posts" role="search" key={JSON.stringify([q, category, tag, series])}
        className="mt-7 grid grid-cols-2 items-end gap-3 lg:grid-cols-[2fr_1fr_1fr_1.2fr_auto]">
        <label className="col-span-2 min-w-0 lg:col-span-1">
          <span className="eyebrow">검색어</span>
          <input type="search" name="q" defaultValue={q} placeholder="제목, 본문, 태그 검색"
            className="mt-1 block h-12 w-full rounded-lg border border-ink/30 bg-paper px-3 placeholder:text-muted" />
        </label>
        {filters.map(({ name, label, selected, options }) => (
          <label key={name} className="min-w-0">
            <span className="eyebrow">{label}</span>
            <select name={name} defaultValue={selected}
              className="mt-1 block h-12 w-full rounded-lg border border-ink/30 bg-paper px-2">
              <option value="">전체</option>
              {[...new Set(options)].map(option => <option key={option}>{option}</option>)}
            </select>
          </label>
        ))}
        <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-lg bg-ink px-6 font-semibold text-paper hover:underline">
          <Search size={17} aria-hidden="true" /> 검색
        </button>
      </form>
      <div className="mb-6 mt-2 flex min-h-11 items-center justify-between gap-3 text-sm text-muted">
        <p>{series || (searching ? "검색 결과" : "전체 글")} · {filtered.length}편</p>
        {searching && <Link href="/posts" className="shrink-0 py-3 text-track underline underline-offset-4">초기화</Link>}
      </div>
      <section aria-label="학습 기록 목록" className="grid gap-x-10 sm:grid-cols-2">
        {posts.map((post, index) => {
          const lead = !searching && current === 1 && index === 0;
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
                    {series && <span className="font-mono">{post.position}편</span>}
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
        {!posts.length && <p className="py-10 text-muted">조건에 맞는 글이 없습니다. 검색어나 필터를 바꿔 보세요. <Link className="underline" href="/posts">전체 글 보기</Link></p>}
      </section>
      <Pagination currentPage={current} totalPage={pages} />
    </div>
  );
}
