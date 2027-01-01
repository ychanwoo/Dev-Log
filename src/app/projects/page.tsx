import { preview } from "@/lib/site";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Tools } from "@/components/TechStack";
import studies from "@/content/case-studies.json";
import { projects } from "@/lib/projects";
import { ProjectMark } from "./ProjectMark";

export const metadata = preview({
  path: "/projects", image: "/og/projects.png",
  title: "Projects",
  description: "우영찬의 프로젝트별 역할, 기술 선택, 문제 해결 과정과 공개 작업 기록입니다.",
});

export default function ProjectsPage() {
  return (
    <div className="project-archive mx-auto max-w-7xl px-gutter pb-section">
      <header className="pb-6 pt-12 sm:pt-16">
        <div data-scroll-focus="">
          <p className="lane-label eyebrow text-track">Portfolio</p>
          <h1 className="archive-title mt-3">Projects<span className="text-track">.</span></h1>
          <nav aria-label="프로젝트 바로가기" className="mt-6 grid gap-x-6 lg:grid-cols-5">
            {projects.map(({slug, name}, index) => (
              <a key={slug} href={`#${slug}`} className="flex min-h-12 items-center gap-2 border-t border-ink/30 text-sm hover:border-track hover:text-track">
                <span className="font-mono text-xs text-track">{String(index+1).padStart(2, "0")}</span>
                {name} <ArrowDownRight className="ml-auto text-track" size={15} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </header>
      {projects.map(project => {
        const { slug, name, label, period, description, role, contribution, stack } = project;
        const href = `/projects/${slug}`;
        return (
          <article key={slug} id={slug} tabIndex={-1} aria-labelledby={slug + "-title"}
            className="archive-entry scroll-mt-20 border-t border-ink/25 py-10 lg:py-12">
            <div data-scroll-focus="" className="archive-grid grid items-start gap-7 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
              <Link href={href} aria-label={name + " 상세 보기"} className="archive-cover block">
                <ProjectMark slug={slug} />
                <div className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-xs text-muted">
                  <span lang="en">{label}</span><span>{period}</span>
                </div>
              </Link>
              <div>
                <h2 id={slug + "-title"} className="display-font text-3xl tracking-tight sm:text-[2.5rem]">
                  <Link href={href} className="inline-flex items-center gap-3 hover:text-track">
                    {name} <ArrowUpRight size={24} aria-hidden="true" />
                  </Link>
                </h2>
                <p className="mt-3 text-pretty leading-7">{description}</p>
                <dl className="my-6 grid grid-cols-[4rem_1fr] gap-y-3 text-sm leading-6">
                  <dt className="text-muted">역할</dt><dd>{role}</dd>
                  <dt className="text-muted">기여</dt><dd>{contribution}</dd>
                  <dt className="text-muted">기술</dt><dd><Tools items={stack} /></dd>
                </dl>
                <Link href={href + "#solution"} className="group block border-t border-ink/20 pt-4">
                  <span className="eyebrow text-track">Case study</span>
                  <span className="mt-1 flex items-center justify-between gap-3 font-medium group-hover:text-track">
                    {studies[slug].question} <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
