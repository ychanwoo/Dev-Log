import { Tools } from "@/components/TechStack";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/projects";
import { listPosts } from "@/lib/posts";
import { ProjectMark } from "../ProjectMark";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return { title: project.name, description: project.description };
}

const link = "inline-block py-2 font-medium text-track underline underline-offset-4 hover:text-ink";
const title = "display-font text-3xl tracking-tight sm:text-4xl";

export default async function ProjectPage(props: Props) {
  const p = await getProject(props);
  const posts = listPosts(p.slug);
  return (
    <article className="mx-auto max-w-6xl px-gutter py-10 leading-7">
      <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 hover:text-track">
        <ArrowLeft size={18} aria-hidden="true" /> 프로젝트 목록
      </Link>
      <header className="grid items-center gap-8 border-b border-ink/30 py-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="eyebrow text-track">{p.role} / {p.period}</p>
          <h1 className="display-font my-5 text-[clamp(2.25rem,8vw,5rem)] leading-none tracking-tight">{p.name}</h1>
          <p className="max-w-lg text-lg leading-8">{p.description}</p>
          <div className="mt-6"><Tools items={p.stack} /></div>
          {p.award && <Link className={link} href="/about#awards">{p.award}</Link>}
        </div>
        <ProjectMark slug={p.slug} />
      </header>
      <div className="grid gap-10 py-12 lg:grid-cols-[1fr_2fr]">
        <section>
          <h2 className={title}>기술 선택</h2>
          <p className="mt-5 text-muted">{p.choice}</p>
        </section>
        <section>
          <h2 className={title}>담당한 일</h2>
          <p className="mt-5 font-semibold">{p.contribution}</p>
          <ul className="mt-5 divide-y divide-ink/20">
            {p.work.map(({ text, prs }) => (
              <li key={text} className="py-4">
                <p>{text}</p>
                <div className="flex flex-wrap gap-x-5">
                  {prs.map(n => <a key={n} href={`${p.repo}/pull/${n}`} className={link}>PR #{n}</a>)}
                  {p.slug === "shoeplan" && prs.includes(204) &&
                    <a className={link} href="https://github.com/ychanwoo/ShoePlan-mobile/pull/2">모바일 앱 PR #2</a>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section id="solution" className="case-study scroll-mt-24">
        <div><p className="eyebrow text-track">Troubleshooting</p>
        <h2 className="mt-4 text-2xl font-semibold leading-snug">{p.problem}</h2></div>
        <div>
        <dl className="divide-y divide-ink/20">
          {[["원인", p.cause], ["수정", p.fix], ["검증과 한계", p.verification]].map(([label, value]) => (
            <div key={label} className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[7rem_1fr]">
              <dt className="font-semibold text-track">{label}</dt><dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-x-5">
          <a className={link} href={`${p.repo}/pull/${p.casePR}`}>PR #{p.casePR}</a>
          {p.commits.map(sha => <a key={sha} className={link} href={`${p.repo}/commit/${sha}`}>커밋 {sha}</a>)}
        </div>
        </div>
      </section>
      <footer className="flex flex-wrap gap-x-6 py-8">
        <a href={p.href} className={link}>GitHub 저장소</a>
        {p.slug === "shoeplan" && <>
          <a className={link} href={p.href + "/blob/main/docs/troubleshooting/inference-timeout.md"}>추론 시간 측정</a>
          <a className={link} href={p.href + "/blob/main/docs/outsole-analysis-evaluation.md"}>모델 평가</a>
        </>}
        {posts.map(({ slug, title }) => <Link key={slug} className={link} href={`/posts/${slug}`}>{title}</Link>)}
      </footer>
    </article>
  );
}
