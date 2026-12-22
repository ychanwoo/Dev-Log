import { Tools } from "@/components/TechStack";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectMark } from "./ProjectMark";

export const metadata = {
  title: "Projects",
  description: "우영찬의 프로젝트별 역할, 기술 선택, 문제 해결 과정과 공개 작업 기록입니다.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-gutter pb-section">
      <header className="py-section">
        <p className="eyebrow text-track">Youngchan Woo / Portfolio</p>
        <h1 className="display-font mt-4 text-6xl tracking-tight sm:text-8xl">Projects</h1>
        <p className="mt-5 max-w-xl leading-7 text-muted">
          러닝화 한 켤레의 주행거리부터 도시의 이동 경로까지, 데이터를 화면에 옮기며 해결한 문제를 정리했습니다.
        </p>
      </header>
      <ol className="border-b border-ink/30">
        {projects.map((project, index) => (
          <li key={project.slug} className="border-t border-ink/30">
            <Link href={`/projects/${project.slug}`}
              className="group grid items-center gap-6 py-8 md:grid-cols-[1fr_2fr_auto] md:gap-10">
              <ProjectMark slug={project.slug} />
              <div>
                <p className="eyebrow text-track">{String(index + 1).padStart(2, "0")} / {project.role}</p>
                <h2 className="display-font mt-2 text-4xl tracking-tight group-hover:text-track sm:text-5xl">{project.name}</h2>
                <p className="mt-4 leading-7">{project.description}</p>
                <p className="mt-2 leading-7 text-muted">{project.contribution}</p>
                <div className="mt-5"><Tools items={project.stack} /></div>
              </div>
              <span className="flex items-center gap-2 font-semibold group-hover:text-track">
                상세 보기 <ArrowUpRight size={19} aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
