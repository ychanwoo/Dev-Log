import { absolute, pageSize, preview } from "@/lib/site";
import { findPosts } from "@/lib/discovery.mjs";
import { listPosts, readPost } from "@/lib/posts";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search } from "lucide-react";
import RssDialog from "./RssDialog";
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
    <div className="mx-auto max-w-7xl px-gutter pb-section pt-8 sm:pt-16">
      <header className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-4 border-b border-ink/30 pb-5 md:grid-cols-[1fr_minmax(16rem,23rem)_auto] md:gap-8">
        <div>
          <p className="eyebrow lane-label mb-3 text-track" lang="en">Study notes</p>
          <h1 className="archive-title">Dev Log<span className="text-track">.</span></h1>
        </div>
        <p className="col-span-2 row-start-2 text-pretty text-[0.9375rem] leading-relaxed text-muted md:col-span-1 md:row-auto">
          전공 수업과 영어 공부에서 배운 점, 프로젝트에서 마주친 문제를 풀어낸 과정을 기록합니다.
        </p>
        <RssDialog feed={absolute("/rss.xml")} />
      </header>
      <form action="/posts" role="search" key={JSON.stringify([q, category, tag, series])}
        className="mt-5 grid grid-cols-[repeat(3,minmax(0,1fr))_auto] items-end gap-x-3 gap-y-4 lg:grid-cols-[2fr_1fr_1fr_1.2fr_auto] lg:gap-6">
        <label className="col-span-full min-w-0 lg:col-span-1">
          <span className="eyebrow">검색어</span>
          <input type="search" name="q" defaultValue={q} placeholder="제목, 본문, 태그 검색"
            className="block h-11 w-full border-b border-muted bg-paper placeholder:text-muted focus:border-track" />
        </label>
        {filters.map(({ name, label, selected, options }) => (
          <label key={name} className="min-w-0">
            <span className="eyebrow">{label}</span>
            <select name={name} defaultValue={selected}
              className="block h-11 w-full border-b border-muted bg-paper focus:border-track">
              <option value="">전체</option>
              {[...new Set(options)].map(option => <option key={option}>{option}</option>)}
            </select>
          </label>
        ))}
        <button type="submit" className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-sm bg-ink text-sm font-semibold text-paper hover:underline sm:px-6">
          <Search size={17} aria-hidden="true" /> <span className="sr-only sm:not-sr-only">검색</span>
        </button>
      </form>
      <div className="mb-3 mt-2 flex min-h-11 items-center justify-between gap-3 text-sm text-muted">
        <p>{[category, tag, series].filter(Boolean).join(" · ") || (searching ? "검색 결과" : "전체 글")} · {filtered.length}편</p>
        {searching && <Link href="/posts" className="shrink-0 py-3 text-track underline underline-offset-4">초기화</Link>}
      </div>
      <section aria-label="학습 기록 목록" className="grid gap-x-10 sm:grid-cols-2">
        {posts.map((post, index) => {
          const lead = !searching && current === 1 && index === 0;
          return (
            <article key={post.slug} className={lead ? "mb-8 sm:col-span-2 sm:mb-14" : "border-t border-ink/20 py-6 sm:py-9"}>
              <Link prefetch={lead ? null : false} href={"/posts/" + post.slug} className={lead
                ? "group grid items-center gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-14"
                : "group grid grid-cols-[minmax(0,1fr)_30%] items-center gap-4 sm:gap-6"}>
                <div className={lead
                  ? "relative aspect-video overflow-hidden rounded-sm bg-mist"
                  : "relative order-last aspect-[4/3] overflow-hidden rounded-sm bg-mist lg:aspect-video"}>
                  <Image src={post.image} alt="" fill priority={lead}
                    sizes={lead ? "(min-width: 1280px) 690px, (min-width: 1024px) 52vw, 94vw" : "(min-width: 1280px) 180px, (min-width: 640px) 14vw, 28vw"}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.02]" />
                </div>
                <div className="min-w-0">
                  {lead && <p className="eyebrow lane-label mb-3 text-track" lang="en">Latest note</p>}
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-relaxed text-muted">
                    {series && <span className="font-mono">{post.position}편</span>}
                    <span className="font-medium text-track">{post.tags.map((tag, i) => (
                      <span key={tag} className="inline-block">{i > 0 && "\u00a0· "}{tag}</span>
                    ))}</span>
                    <time dateTime={post.date} className="font-mono">{post.date}</time>
                  </p>
                  <h2 className={"display-font mt-2 text-balance leading-snug tracking-tight group-hover:text-track " +
                    (lead ? "text-2xl sm:text-[2rem]" : "text-lg lg:text-[1.375rem]")}>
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
