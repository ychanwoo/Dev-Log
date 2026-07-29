import path from "path";
import fs from "fs";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrism from "rehype-prism-plus";

export default async function DevLogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const filePath = path.join(
    process.cwd(),
    "src/app/posts/posts-data",
    `${slug}.mdx`
  );
  const fileContent = fs.readFileSync(filePath, "utf-8");

  // frontmatter 분리
  const { data, content } = matter(fileContent);

  // mdx 변환
  const { content: mdxContent } = await compileMDX({
    source: content,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm], // table
        rehypePlugins: [rehypePrism], // 코드에 color 적용
      },
    },
    components: {}, // tag 커스터마이징
  });

  return (
    <div className="min-h-[70vh] bg-[#f5f2ed] px-5 py-14 sm:px-8 lg:py-20">
      <article className="prose prose-lg mx-auto max-w-3xl prose-headings:font-normal prose-p:leading-8">
        <header className="mb-14 border-b border-black/15 pb-10">
          <p className="eyebrow mb-5">Dev Log · {data.date}</p>
          <h1 className="display-font !mb-0 text-5xl leading-tight tracking-tight sm:text-6xl">{data.title}</h1>
        </header>
        {mdxContent}
      </article>
    </div>
  );
}
