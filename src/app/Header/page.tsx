"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function HeaderPage() {
  const pathname = usePathname();
  const [isPathContainPosts, setIsPathContainPosts] = useState(false);

  // * Projects 부분으로 이동
  const handleScrollToProjects = () => {
    if (pathname === "/") {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  //* 경로가 /Posts로 시작할 경우
  useEffect(() => {
    if (pathname.startsWith("/posts")) {
      setIsPathContainPosts(true);
    } else {
      setIsPathContainPosts(false);
    }
  }, [pathname]);

  return (
    <>
      {/* 경로에 /post가 포함되지 않는 경우 */}
      {!isPathContainPosts && (
        <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f5f2ed]/90 backdrop-blur-md">
          <div className="mx-auto flex h-18 max-w-7xl items-center px-5 sm:px-8">
            {/* 헤더바 */}
            <div className="flex w-full items-center justify-between">
              {/* 이름 */}
              <div>
                <Link href="/" className="flex items-center">
                  <span className="display-font text-2xl tracking-tight">
                    ychwoo
                  </span>
                </Link>
              </div>
              {/* 프로젝트 및 DevLog 버튼 */}
              <div className="flex items-center gap-5">
                <button
                  onClick={handleScrollToProjects}
                  className="text-sm text-[#62616a] transition-colors hover:text-[#202027]"
                >
                  Projects
                </button>
                <Link href="/posts" className="rounded-full bg-[#202027] px-4 py-2 text-sm text-white transition-colors hover:bg-[#b77169]">
                  Dev Log
                </Link>
              </div>
            </div>
          </div>
        </header>
      )}
      {/* 경로에 /post가 포함되는 경우 */}
      {isPathContainPosts && (
        <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f5f2ed]/90 backdrop-blur-md">
          <div className="mx-auto flex min-h-18 max-w-7xl items-center px-5 py-4 sm:px-8">
            {/* 헤더바 */}
            <div className="flex w-full flex-wrap items-center gap-x-8 gap-y-3">
              {/* 이름 */}
              <div>
                <Link href="/" className="flex items-center">
                  <span className="display-font text-2xl tracking-tight">
                    Dev Log
                  </span>
                </Link>
              </div>
              {/* filter 목록 */}
              <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#62616a]">
                <Link
                  href="/posts"
                  className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-[2px] after:bg-[#545454] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  All
                </Link>
                <Link
                  href="/posts?tag=HTML/CSS"
                  className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-[2px] after:bg-[#545454] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  HTML/CSS
                </Link>
                <Link
                  href="/posts?tag=TypeScript"
                  className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-[2px] after:bg-[#545454] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  TypeScript
                </Link>
                <Link
                  href="/posts?tag=React"
                  className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-[2px] after:bg-[#545454] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  React
                </Link>
                <Link
                  href="/posts?tag=Next.js"
                  className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-[2px] after:bg-[#545454] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  Next.js
                </Link>
              </nav>
              {/* 프로젝트 및 DevLog 버튼 */}
              <div className="ml-auto flex items-center gap-5">
                <button
                  disabled={true}
                  onClick={handleScrollToProjects}
                  className="text-gray-500 text-sm cursor-not-allowed"
                >
                  Projects
                </button>
                <Link href="/" className="rounded-full bg-[#202027] px-4 py-2 text-sm text-white transition-colors hover:bg-[#b77169]">Home</Link>
              </div>
            </div>
          </div>
        </header>
      )}
    </>
  );
}
