import Image from "next/image";
import Link from "next/link";
import { Award, ArrowDownRight, ArrowUpRight, BadgePlus, CircleFadingArrowUp, Goal, type LucideIcon } from "lucide-react";
import LatestPosts from "@/components/LatestPosts";
import BrandPortrait from "@/components/BrandPortrait";
import TechStack from "@/components/TechStack";
import { projects } from "@/lib/projects";
import { ProjectMark } from "./projects/ProjectMark";

const goals: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Goal, title: "Running", text: "한 달에 200km 달리기" },
  { icon: BadgePlus, title: "Monthly", text: "배움을 꾸준히 기록하기" },
  { icon: CircleFadingArrowUp, title: "Yearly", text: "하나 이상의 프로젝트를 완성하기" },
];

export default function RootPage() {
  return <div className="journey">
    <svg aria-hidden="true" className="course" viewBox="0 0 1000 3000" preserveAspectRatio="none">
      <path id="route" pathLength="1" d="M830 10 C1080 300 900 505 520 505 S30 565 30 795 S125 980 340 1120 S760 1190 905 1340 S970 1580 690 1580 S30 1600 30 1930 L30 2770 Q30 2980 245 2980 H980" />
      <use href="#route" className="route-line" />
    </svg>
    <section aria-labelledby="brand-name" className="hero px-gutter py-section">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:min-h-[65svh] lg:grid-cols-[1.3fr_1fr]">
        <div>
          <ul aria-label="관심 분야" lang="en" className="mb-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs font-semibold text-track">
            {["AI & Machine Learning", "Data Analysis", "Web Development"].map((topic) => (
              <li key={topic} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-track" />
                {topic}
              </li>
            ))}
          </ul>
          <h1 id="brand-name" lang="en" className="display-font text-[clamp(3.25rem,14vw,8.25rem)] leading-[0.91] tracking-[-0.055em] lg:text-[clamp(5rem,9vw,8.25rem)]">
            Youngchan<br /><em className="font-normal text-track">Woo</em>
            <span lang="ko" className="ml-5 inline-block font-sans text-[0.25em] font-medium tracking-normal">우영찬</span>
          </h1>
          <p className="mt-8 max-w-[29rem] text-base leading-[1.85] text-muted sm:text-lg">
            러닝을 좋아하고 AI와 빅데이터를 전공하고 있습니다.{" "}
            <span className="block">데이터를 분석하고, 그 결과를 실제 서비스로 구현하는 과정을 좋아합니다.</span>
          </p>
          <Link href="/about#korus" lang="en" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-track/60 underline-offset-4 hover:text-track">
            <Award aria-hidden="true" size={19} className="shrink-0 text-track" />
            2026 KORUS Scholar · KIAT
            <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
          </Link>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/posts" className="brand-action brand-action-primary">Read Dev Log <ArrowUpRight size={16} /></Link>
            <a href="#contact" className="brand-action">Contact <ArrowDownRight size={16} /></a>
          </div>
        </div>
        <BrandPortrait />
      </div>
    </section>

    <section id="profile" className="grid border-b border-black/15 lg:grid-cols-[.78fr_1.22fr]">
      <div className="studio relative min-h-80 overflow-hidden border-b border-black/15 lg:min-h-[44rem] lg:border-b-0 lg:border-r">
        <Image src="/about.jpg" alt="작업 공간" fill sizes="(min-width:1024px) 39vw, 100vw" className="object-cover grayscale-[12%]" />
      </div>
      <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <p className="eyebrow mb-7">About</p>
        <h2 className="display-font max-w-xl text-4xl leading-tight tracking-tight sm:text-5xl">From running data to web services.</h2>
        <p className="mt-7 max-w-xl leading-8 text-muted">러닝을 하다 보면 운동화를 언제 바꿔야 할지 궁금해집니다. ShoePlan에서는 주행 거리와 AI가 분석한 밑창 마모 패턴을 한눈에 볼 수 있도록 만들었습니다.</p>
        <Link href="/about" className="my-6 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-track">소개와 이력 보기 <ArrowUpRight size={18} aria-hidden="true" /></Link>
        <TechStack cards />
      </div>
    </section>

    <section className="page-band">
      <h2 className="eyebrow mb-6 text-track">A small practice</h2>
      <div className="grid gap-8 sm:grid-cols-3">
        {goals.map(({ icon: Icon, title, text }) => (
          <div key={title} className="practice">
            <Icon size={28} strokeWidth={1.4} className="text-track" aria-hidden="true" />
            <h3 className="display-font mt-4 text-3xl">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>

    <section id="projects" className="page-band grid scroll-mt-18 gap-10 lg:grid-cols-[1fr_1.65fr]">
      <div className="self-start lg:sticky lg:top-32">
        <p className="eyebrow mb-4 text-track">Selected work</p>
        <h2 className="display-font mb-7 text-5xl tracking-tight sm:text-6xl">Projects</h2>
        <Link href="/projects" className="brand-action">전체 프로젝트 보기 <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="space-y-16">
        {projects.slice(0, 3).map((project, i) => (
          <Link key={project.slug} className="group block" href={`/projects/${project.slug}`}>
            <ProjectMark slug={project.slug} />
            <div className="mt-5 flex items-center gap-4">
              <span className="eyebrow text-track">0{i+1}</span>
              <h3 className="display-font text-3xl sm:text-4xl">{project.name}</h3>
              <ArrowUpRight className="ml-auto" aria-hidden="true" />
            </div>
            <p className="mt-3 leading-7 text-muted">{project.description}</p>
            <p className="mt-2 text-sm leading-6">{project.role} · {project.contribution}</p>
          </Link>
        ))}
      </div>
    </section>
    <LatestPosts />
  </div>;
}
