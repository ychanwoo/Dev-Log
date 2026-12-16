import { postSlugs, readPost } from "@/lib/posts";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrism from "rehype-prism-plus";

export const dynamicParams = false;

export function generateStaticParams() {
  return postSlugs().map((slug) => ({ slug }));
}

export default async function DevLogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { post, content } = readPost(slug);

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
          <p className="eyebrow mb-5">Dev Log · {post.date}</p>
          <h1 className="display-font !mb-0 break-keep text-balance text-4xl leading-tight tracking-tight sm:text-6xl">{post.title}</h1>
        </header>
        {mdxContent}
      </article>
    </div>
  );
}
