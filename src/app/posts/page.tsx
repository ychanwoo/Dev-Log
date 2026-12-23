import { listPosts } from "@/lib/posts";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpenText, Layers3 } from "lucide-react";
import DevLogPageTagName from "@/components/DevLogDetail";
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
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const postsPerPage = 9; // 한 페이지당 게시물 개수

  const allPosts = listPosts();

  // * filter 기능
  const selectedTag = params.tag;
  const filteredPosts = selectedTag
    ? allPosts.filter((post) => post.tags.includes(selectedTag))
    : allPosts;

  //* pagination (필터링된 결과에 적용)
  const totalPosts = filteredPosts.length;
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const posts = filteredPosts.slice(startIndex, endIndex);
  const tags = ["All", ...Array.from(new Set(allPosts.flatMap((post) => post.tags)))];
  const featuredPost = posts[0];
  const archivePosts = posts.slice(1);

  return (
    <div className="post-index min-h-[70vh] overflow-hidden bg-paper px-gutter py-section">
      <div className="mx-auto max-w-7xl">
        <div className="relative mb-12 overflow-hidden border border-black/15 bg-mist px-6 py-10 shadow-[6px_7px_0_rgba(32,32,39,0.1)] sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-12 -top-20 h-[19rem] w-[19rem] rounded-full border border-ink/15" />
          <div className="pointer-events-none absolute -right-2 top-12 h-48 w-48 rounded-full border border-ink/15" />
          <div className="relative flex flex-wrap items-end justify-between gap-8">
            <div><p className="eyebrow mb-5">Study notes</p><h1 className="display-font text-5xl tracking-[-0.04em] sm:text-7xl">Dev Log<span className="text-track">.</span></h1></div>
            <div><p className="text-xs leading-7 text-muted sm:whitespace-nowrap">전공 공부와 웹 프로젝트에서 배운 내용을 모았습니다.</p><div className="mt-5 flex items-center gap-3 text-xs tracking-[0.14em] text-muted"><BookOpenText size={15} /> {totalPosts} NOTES IN THE ARCHIVE</div></div>
          </div>
        </div>
        <nav className="mb-12 flex flex-wrap gap-2" aria-label="Post categories">
          {tags.map((tag) => { const isActive = tag === "All" ? !selectedTag : selectedTag === tag; const href = tag === "All" ? "/posts" : `/posts?tag=${encodeURIComponent(tag)}`; return <Link key={tag} href={href} className={`rounded-full border px-3.5 py-2 text-xs transition-all ${isActive ? "border-ink bg-ink text-white shadow-[2px_3px_0_rgba(32,32,39,0.14)]" : "border-black/15 bg-white/45 text-muted hover:-translate-y-0.5 hover:border-ink/50 hover:text-ink"}`}>{tag === "All" ? "All notes" : tag}</Link>; })}
        </nav>

        {featuredPost && <section className="mb-12">
          <div className="mb-4 flex items-center justify-between"><p className="eyebrow">Latest note</p><span className="text-xs tracking-[0.14em] text-muted">01 / {String(totalPosts).padStart(2, "0")}</span></div>
          <Link href={`/posts/${featuredPost.slug}`} className="featured-note group grid overflow-hidden border border-black/15 bg-ink text-paper shadow-[7px_8px_0_rgba(32,32,39,0.14)] transition-transform hover:-translate-y-1 lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative min-h-[17.5rem] overflow-hidden lg:min-h-[23rem]"><Image src={featuredPost.image} alt={`${featuredPost.title} Log thumbnail`} fill className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" /><span className="absolute bottom-5 left-5 rounded-full border border-white/35 bg-ink/25 px-3 py-1 text-[0.65rem] tracking-[0.14em]">LATEST ENTRY</span></div>
            <div className="flex flex-col p-7 sm:p-10"><div className="flex items-center justify-between gap-4"><DevLogPageTagName post={featuredPost} /><span className="text-xs text-[#bcb8c1]">{featuredPost.date}</span></div><div className="my-auto py-12"><h2 className="display-font max-w-xl text-4xl leading-[1.02] tracking-tight sm:text-5xl">{featuredPost.title}</h2><p className="mt-5 max-w-md text-sm leading-7 text-[#bcb8c1]">Study notes on {featuredPost.tags.join(", ")}.</p></div><span className="inline-flex items-center gap-2 border-b border-white/35 pb-2 text-sm group-hover:border-lane group-hover:text-lane">Read note <ArrowUpRight size={15} /></span></div>
          </Link>
        </section>}

        <div className="mb-6 flex items-center justify-between"><div className="flex items-center gap-2"><Layers3 size={16} strokeWidth={1.5} /><h2 className="display-font text-3xl">Archive</h2></div><span className="text-xs text-muted">{archivePosts.length} entries</span></div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {archivePosts.map((post, index) => <article key={post.slug} className="group overflow-hidden border border-black/10 bg-white shadow-[3px_4px_0_rgba(32,32,39,0.09)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_8px_0_rgba(32,32,39,0.15)]">
            <Link href={`/posts/${post.slug}`} className="flex h-full flex-col"><div className="relative h-44 overflow-hidden"><Image src={post.image} alt={`${post.title} Log thumbnail`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" /><span className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[0.62rem] tracking-[0.12em] text-ink">{String(index + 2).padStart(2, "0")}</span></div><div className="flex flex-1 flex-col p-5"><div className="flex items-start justify-between gap-3"><DevLogPageTagName post={post} /><span className="shrink-0 text-[0.68rem] text-muted">{post.date}</span></div><h3 className="display-font mt-8 text-2xl leading-tight tracking-tight">{post.title}</h3><span className="mt-auto inline-flex items-center gap-1 pt-7 text-xs tracking-wide text-muted transition-colors group-hover:text-track">OPEN NOTE <ArrowUpRight size={13} /></span></div></Link>
          </article>)}
        </div>
        <Pagination currentPage={currentPage} totalPage={totalPages} />
      </div>
    </div>
  );
}
