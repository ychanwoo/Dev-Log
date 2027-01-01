import { absolute, pageSize, preview } from "@/lib/site";
import { findPosts } from "@/lib/discovery.mjs";
import { listPosts, readPost } from "@/lib/posts";
import Link from "next/link";
import Image from "next/image";
import "./archive.css";
import { SlidersHorizontal, Search } from "lucide-react";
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

  const categories = ["", ...new Set(all.map(post => post.category))].map(name => ({
    name, count: name ? all.filter(post => post.category === name).length : all.length,
  })).sort((a, b) => b.count - a.count);

  function categoryUrl(name: string) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries({ q, category: name, tag, series })) {
      if (value) params.set(key, value);
    }
    return params.size ? "/posts?" + params : "/posts";
  }

  return (
    <div className="journal mx-auto pb-section">
      <header className="journal-heading">
        <div>
          <h1 className="archive-title">Dev Log<span className="text-track">.</span></h1>
          <p className="mt-3 text-muted">프로젝트에서 풀어낸 문제와 전공 수업, 영어 공부에서 배운 점을 기록합니다.</p>
        </div>
        <RssDialog feed={absolute("/rss.xml")} />
      </header>
      <div className="journal-toolbar">
        <nav aria-label="카테고리별 글 목록" className="categories">
          {categories.map(({ name, count }) => (
            <Link key={name} href={categoryUrl(name)} aria-current={category === name ? "true" : undefined}>
              {name || "전체"} <span>{count}</span>
            </Link>
          ))}
        </nav>
        <form action="/posts" role="search" key={JSON.stringify([q, category, tag, series])}>
          <div className="journal-query">
            <button type="submit" aria-label="검색"><Search size={17} /></button>
            <input type="search" name="q" id="post-search" aria-label="검색어" defaultValue={q} placeholder="제목, 본문, 태그 검색" />
          </div>
          <details open={Boolean(series || tag)}>
            <summary><SlidersHorizontal size={16} /> 필터</summary>
            <div className="journal-filters">
              {filters.map(({ name, label, selected, options }) => (
                <label key={name}>
                  {label}
                  <select name={name} defaultValue={selected}>
                    <option value="">전체</option>
                    {[...new Set(options)].map(option => <option key={option}>{option}</option>)}
                  </select>
                </label>
              ))}
              <Link href="/posts" className="inline-flex min-h-11 items-center justify-center text-sm">초기화</Link>
              <button type="submit">검색</button>
            </div>
          </details>
        </form>
      </div>
      {searching && (
        <div className="mb-5 flex items-center justify-between gap-3 text-sm text-track">
          <p>검색 결과 {filtered.length}편 · {[q, category, tag, series].filter(Boolean).join(" · ")}</p>
          <Link href="/posts" className="shrink-0 py-3 underline">전체 초기화</Link>
        </div>
      )}
      <section aria-label="학습 기록 목록" className="journal-grid">
        {posts.map((post, index) => {
          const lead = !searching && current === 1 && index === 0;
          return (
            <article key={post.slug} className={lead ? "featured-note" : undefined}>
              <Link href={"/posts/" + post.slug} prefetch={lead ? null : false} className="group">
                <div className="relative aspect-video overflow-hidden rounded-lg bg-mist">
                  <Image src={post.image} alt="" fill priority={lead}
                    sizes="(min-width: 1072px) 502px, (min-width: 651px) 48vw, 94vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.02]" />
                </div>
                <div className="note-info">
                  <p className="flex items-center gap-2 text-[.8125rem] text-muted">
                    <Image src="/canyon.webp" width={23} height={23} alt="" className="size-[1.45rem] rounded-full object-cover" />
                    Youngchan Woo <span className="text-track">·</span>
                    <time dateTime={post.date}>{post.date.replaceAll("-", ".")}</time>
                  </p>
                  <h2 className="display-font group-hover:text-track">{post.title}</h2>
                  {lead && post.subtitle && <p className="mt-2 text-muted">{post.subtitle}</p>}
                  <p className="note-tags">{series && post.position + "편 · "}{post.tags.join(" · ")}</p>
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
