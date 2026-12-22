import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Tools } from "@/components/TechStack";
import { projects, type ProjectSlug } from "@/lib/projects";
import { ProjectMark } from "./ProjectMark";

export const metadata = {
  title: "Projects",
  description: "우영찬의 프로젝트별 역할, 기술 선택, 문제 해결 과정과 공개 작업 기록입니다.",
};

const cases: Record<ProjectSlug, string> = {
  shoeplan: "밑창 사진 분석 요청을 하나로 묶어 추론 지연 개선",
  "bomnae-masil": "지도 전환 시 마커와 경로선 중복 제거",
  hobbism: "첫 방문 시 카카오 공유 SDK 로딩 오류 해결",
  traini: "주간 리뷰 변경 시 기존 훈련 계획 보존",
  pinwish: "대표 사진 요청 중복 제거와 빈 표지 방지",
};

export default function ProjectsPage() {
  return (
    <div className="project-archive mx-auto max-w-7xl px-gutter pb-section">
      <header className="pb-8 pt-12 sm:pt-16">
        <p className="eyebrow text-track">Youngchan Woo / Portfolio</p>
        <h1 className="display-font mt-3 text-6xl tracking-tight sm:text-8xl">Projects</h1>
        <nav aria-label="프로젝트 바로가기" className="mt-6 flex flex-wrap gap-x-7">
          {projects.map(({slug, name}, index) => (
            <a key={slug} href={`#${slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-track">
              <span className="font-mono text-xs text-track">{String(index+1).padStart(2, "0")}</span>
              {name} <ArrowDownRight size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </header>
      {projects.map(project => {
        const { slug, name, label, period, description, role, contribution, stack } = project;
        const href = `/projects/${slug}`;
        return (
          <article key={slug} id={slug} aria-labelledby={slug + "-title"}
            className="archive-entry grid scroll-mt-20 items-start gap-7 border-t border-ink/40 py-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-16 lg:py-14">
            <Link href={href} aria-label={name + " 상세 보기"} className="archive-cover block">
              <ProjectMark slug={slug} />
              <div className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-xs text-muted">
                <span lang="en">{label}</span><span>{period}</span>
              </div>
            </Link>
            <div>
              <h2 id={slug + "-title"} className="display-font text-4xl tracking-tight sm:text-5xl">
                <Link href={href} className="inline-flex items-center gap-3 hover:text-track">
                  {name} <ArrowUpRight size={24} aria-hidden="true" />
                </Link>
              </h2>
              <p className="mt-4 text-lg leading-8">{description}</p>
              <dl className="my-6 grid grid-cols-[4rem_1fr] gap-y-3 text-sm leading-6">
                <dt className="text-muted">역할</dt><dd>{role}</dd>
                <dt className="text-muted">기여</dt><dd>{contribution}</dd>
                <dt className="text-muted">기술</dt><dd><Tools items={stack} /></dd>
              </dl>
              <Link href={href + "#solution"} className="group block border-t border-ink/20 pt-4">
                <span className="eyebrow text-track">Troubleshooting</span>
                <span className="mt-1 flex items-center justify-between gap-3 font-medium group-hover:text-track">
                  {cases[slug]} <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
