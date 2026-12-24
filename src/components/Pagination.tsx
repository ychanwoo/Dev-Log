"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Pagination({ currentPage, totalPage }: { currentPage: number; totalPage: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  function url(page: number) {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(page));
    return pathname + "?" + params.toString();
  }

  if (totalPage <= 1) return null;
  const link = "inline-flex min-h-11 items-center gap-2 text-sm hover:text-track";
  return (
    <nav aria-label="글 목록 페이지" className="mt-7 grid grid-cols-3 items-center border-t border-ink/30 pt-5">
      <div>{currentPage > 1 && <Link className={link} href={url(currentPage - 1)}>
        <ArrowLeft size={17} aria-hidden="true" /> 이전
      </Link>}</div>
      <span className="text-center font-mono text-sm text-muted">{currentPage} / {totalPage}</span>
      <div className="justify-self-end">{currentPage < totalPage && <Link className={link} href={url(currentPage + 1)}>
        다음 <ArrowRight size={17} aria-hidden="true" />
      </Link>}</div>
    </nav>
  );
}
