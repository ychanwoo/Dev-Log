import { Tools } from "@/components/TechStack";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowDownRight, GitCommitHorizontal, GitPullRequest, Github, FileText } from "lucide-react";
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

const link = "proof-link";
const title = "display-font mt-2 text-3xl tracking-tight sm:text-4xl";

export default async function ProjectPage(props: Props) {
  const p = await getProject(props);
  const posts = listPosts(p.slug);
  return (
    <article className="project-detail mx-auto max-w-6xl px-gutter py-10 leading-7">
      <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 hover:text-track">
        <ArrowLeft size={18} aria-hidden="true" /> 프로젝트 목록
      </Link>
      <header className="grid items-center gap-8 border-b border-ink/30 py-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="eyebrow text-track">{p.role} / {p.period}</p>
          <h1 className="display-font my-5 text-[clamp(2.25rem,8vw,5rem)] leading-none tracking-tight">{p.name}</h1>
          <p className="max-w-lg text-lg leading-8">{p.description}</p>
          <div className="mt-6"><Tools items={p.stack} /></div>
          <a href="#solution" className="case-jump mt-7">
            문제 해결 과정 보기 <ArrowDownRight size={19} aria-hidden="true" />
          </a>
          {p.award && <Link className={link} href="/about#awards">{p.award}</Link>}
        </div>
        <ProjectMark slug={p.slug} />
      </header>
      <div className="project-story grid items-start gap-14 py-14 lg:grid-cols-[.85fr_1.35fr] lg:gap-20">
        <section className="lg:sticky lg:top-24">
          <p className="eyebrow text-track" lang="en">01 / Technology</p>
          <h2 className={title}>기술 선택</h2>
          <ul className="mt-8 space-y-7">
            {p.technologyUses.map(({ title, tools, detail }) => (
              <li className="tech-use" key={title}>
                <h3 className="mb-2 text-lg font-bold tracking-tight">{title}</h3>
                <Tools items={tools} />
                <p className="mt-2 text-[0.95rem] leading-7 text-muted">{detail}</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <p className="eyebrow text-track" lang="en">02 / Contributions</p>
          <h2 className={title}>담당한 일</h2>
          <p className="my-6 text-lg font-medium leading-8 text-track">{p.contribution}</p>
          <ol className="work-list">
            {p.work.map(({ title, text, prs }, index) => (
              <li key={title} className="work-item grid grid-cols-[2rem_1fr] gap-3 border-t border-ink/20 py-6 sm:grid-cols-[3rem_1fr]">
                <span aria-hidden="true" className="display-font text-2xl italic text-track">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight sm:text-xl">{title}</h3>
                  <p className="mt-2 leading-7 text-muted">{text}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {prs.map(n => (
                      <a key={n} href={`${p.repo}/pull/${n}`} className="proof-link">
                        <GitPullRequest size={14} aria-hidden="true" /> PR #{n}
                      </a>
                    ))}
                    {p.slug === "shoeplan" && prs.includes(204) &&
                      <a className="proof-link" href="https://github.com/ychanwoo/ShoePlan-mobile/pull/2">
                        <GitPullRequest size={14} aria-hidden="true" /> 모바일 앱 PR #2
                      </a>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <section id="solution" className="case-study scroll-mt-24">
        <div>
          <p className="eyebrow" lang="en">03 / Troubleshooting</p>
          <h2 className="mt-4 text-2xl font-semibold leading-snug">{p.problem}</h2>
          {p.slug === "shoeplan" && (
            <figure className="mt-8">
              <figcaption className="text-sm font-semibold">밑창 분석 시간 · 모델 로드 후 재실행</figcaption>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-sm">이전</span>
                <span aria-hidden="true" className="time-bar flex-1 bg-paper/50" />
                <span className="w-16 text-right font-mono text-sm">217.6초</span>
              </div>
              <div className="mt-2 flex items-center gap-3 text-lane">
                <span className="text-sm">이후</span>
                <div className="flex-1">
                  <div aria-hidden="true" className="time-bar bg-lane" style={{width: (22.7 / 217.6) * 100 + "%"}} />
                </div>
                <span className="w-16 text-right font-mono text-sm font-bold">22.7초</span>
              </div>
              <p className="mt-3 text-xs text-paper/75">로컬 Docker · CPU 0.1개 · 메모리 512MB</p>
            </figure>
          )}
        </div>
        <div>
          <dl className="space-y-7">
            {[["원인", p.cause], ["수정", p.fix], ["검증과 한계", p.verification]].map(([label, value]) => (
              <div key={label} className="case-step">
                <dt className="mb-1 font-bold text-lane">{label}</dt>
                <dd className="leading-8">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <footer className="py-10">
        <h2 className="mb-4 text-lg font-semibold">관련 자료</h2>
        <div className="flex flex-wrap gap-2">
          <a className={link} href={`${p.repo}/pull/${p.casePR}`}>
            <GitPullRequest size={14} aria-hidden="true" /> PR #{p.casePR}
          </a>
          {p.commits.map(sha => (
            <a key={sha} className={link} href={`${p.repo}/commit/${sha}`}>
              <GitCommitHorizontal size={16} aria-hidden="true" /> 커밋 {sha}
            </a>
          ))}
          <a href={p.href} className={link}><Github size={16} aria-hidden="true" /> GitHub 저장소</a>
          {p.slug === "shoeplan" && <>
            <a className={link} href={p.href + "/blob/main/docs/troubleshooting/inference-timeout.md"}>
              <FileText size={16} aria-hidden="true" /> 추론 시간 측정
            </a>
            <a className={link} href={p.href + "/blob/main/docs/outsole-analysis-evaluation.md"}>
              <FileText size={16} aria-hidden="true" /> 모델 평가
            </a>
          </>}
          {posts.map(({ slug, title }) => <Link key={slug} className={link} href={`/posts/${slug}`}>{title}</Link>)}
        </div>
      </footer>
    </article>
  );
}
