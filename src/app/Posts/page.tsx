import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Image from "next/image";
import DevLogPageTagName from "../components/DevLogDetail";
import { Post } from "../types/post";
import Pagination from "../components/Pagination";

export default async function DevLogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; tag?: string }>;
}) {
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const postsPerPage = 9; // 한 페이지당 게시물 개수

  // Posts 폴더 경로
  const postDir = path.join(process.cwd(), "src/app/posts/posts-data");

  // mdx 파일 리스트 읽기
  const files = fs.readdirSync(postDir).filter((file) => file.endsWith(".mdx"));

  // 파일 별로 fromtmatter 작성
  const allPosts: Post[] = files.map((filename) => {
    const filePath = path.join(postDir, filename);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(fileContent);

    return {
      slug: filename.replace(".mdx", ""),
      ...data,
    } as Post;
  });

  // * 작성일 기준으로 정렬 (내림차순)
  allPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // * filter 기능
  const selectedTag = params.tag;
  const filteredPosts = selectedTag
    ? allPosts.filter((post) => post.tags?.includes(selectedTag))
    : allPosts;

  //* pagination (필터링된 결과에 적용)
  const totalPosts = filteredPosts.length;
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const posts = filteredPosts.slice(startIndex, endIndex);

  return (
    <div className="min-h-[70vh] bg-[#f5f2ed] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-5 border-b border-black/15 pb-8">
          <div><p className="eyebrow mb-4">Notes on building</p><h1 className="display-font text-5xl tracking-tight sm:text-6xl">Dev Log</h1></div>
          <p className="max-w-xs text-sm leading-6 text-[#62616a]">프론트엔드 개발 과정에서 배우고 기록한 내용을 모아둡니다.</p>
        </div>
      {/* 한 페이지에 3x3 9개 씩 */}
      <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <div
            key={post.slug}
            className="group overflow-hidden border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(32,32,39,0.12)]"
          >
            <Link href={`/posts/${(post as Post).slug}`} className="">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={(post as Post).image}
                  alt={`${(post as Post).title} Log thumbnail`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h2 className="display-font mb-5 text-2xl leading-tight tracking-tight">
                  {(post as Post).title}
                </h2>
                <div className="flex justify-between items-center">
                  <span className="text-xs tracking-wide text-[#62616a]">
                    {(post as Post).date}
                  </span>
                  <DevLogPageTagName post={post} />
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <Pagination currentPage={currentPage} totalPage={totalPages} />
      </div>
    </div>
  );
}
