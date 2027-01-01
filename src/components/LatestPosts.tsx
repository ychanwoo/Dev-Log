import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { listPosts } from "@/lib/posts";

export default function LatestPosts() {
  const latest = listPosts().slice(0, 3);
  if (!latest.length) return null;

  return (
    <section id="latest" aria-labelledby="latest-heading" className="page-band scroll-mt-18">
      <div data-scroll-focus="" className="mx-auto grid max-w-7xl relative gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-4 text-track" lang="en">Study notes</p>
          <h2 id="latest-heading" className="display-font text-4xl tracking-tight sm:text-5xl">최신 글</h2>
          <p className="mt-5 max-w-xs leading-7 text-muted">
            전공 수업에서 익힌 개념과 프로젝트에서 문제를 해결하며 배운 점을 정리합니다.
          </p>
          <Link href="/posts" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-track">
            전체 글 보기 <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <ol className="divide-y divide-ink/25 border-t border-ink/40">
          {latest.map(({ slug, title, tags, date, image }) => (
            <li key={slug}>
              <Link href={`/posts/${slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-5 sm:grid-cols-[8rem_1fr_auto] sm:py-7">
                <span className="flex items-center gap-3 font-mono text-xs text-muted sm:flex-col sm:items-start sm:gap-1">
                  <time dateTime={date}>{date}</time>
                  <span className="text-track">{tags[0]}</span>
                </span>
                <h3 className="display-font col-start-1 text-2xl tracking-tight group-hover:underline group-hover:underline-offset-4 sm:col-start-2 sm:text-3xl">{title}</h3>
                <Image src={image} alt="" width={360} height={202} className="note-preview" />
                <ArrowUpRight aria-hidden="true" className="col-start-2 row-span-2 row-start-1 group-hover:text-track sm:col-start-3 sm:row-span-1" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
