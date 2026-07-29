"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface PaginationProps {
  currentPage: number;
  totalPage: number;
}

export default function Pagination({
  currentPage,
  totalPage,
}: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString()); // 기존 쿼리에서 page 값만 변경
    return `${pathname}?${params.toString()}`; // 객체를 문자열로 변환
  };

  if (totalPage <= 1) return null;

  return (
    <div className="mt-12 flex items-center justify-center gap-4">
      {/* 이전 페이지 버튼 */}
      <Link
        href={createPageUrl(currentPage - 1)}
        className={`rounded-full px-4 py-2 text-sm transition-colors ${
          currentPage === 1
            ? "cursor-not-allowed bg-black/5 text-gray-400 pointer-events-none"
            : "border border-black/20 bg-white text-[#202027] hover:bg-[#202027] hover:text-white"
        }`}
      >
        Prev
      </Link>

      {/* 현재 & 전체 페이지 표시 */}
      <span className="px-2 py-2 text-sm text-[#62616a]">
        {currentPage} / {totalPage}
      </span>

      {/* 다음 페이지 버튼 */}
      <Link
        href={createPageUrl(currentPage + 1)}
        className={`rounded-full px-4 py-2 text-sm transition-colors ${
          currentPage === totalPage
            ? "cursor-not-allowed bg-black/5 text-gray-400 pointer-events-none"
            : "border border-black/20 bg-white text-[#202027] hover:bg-[#202027] hover:text-white"
        }`}
      >
        Next
      </Link>
    </div>
  );
}
