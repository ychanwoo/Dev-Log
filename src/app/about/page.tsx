import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/projects";

const awards = [
  ["AWS DeepRacer Autonomous Driving Competition", "Excellence Award"],
  ["Daejeon-Chungnam Public Data Utilization Startup Competition", "Excellence Award"],
  ["Medical No-show Data Prediction Competition", "Encouragement Award"],
];

export const metadata: Metadata = {
  title: "About",
  description: "AI와 빅데이터를 전공하는 우영찬의 CSUSM 교환학생 경험, KORUS 장학 이력과 프로젝트를 소개합니다.",
};

const row = "grid gap-5 border-t border-ink/25 py-9 md:grid-cols-[1fr_2fr] md:gap-12 md:py-12";
const heading = "display-font text-3xl tracking-tight sm:text-4xl";
const jump = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-track/60 underline-offset-4 hover:text-track";

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-6xl px-gutter pb-12">
      <header className="grid items-center gap-6 py-section md:grid-cols-[1fr_2fr] md:gap-12">
        <div className="flex items-center gap-5 md:block">
          <Image src="/profile.png" alt="우영찬 프로필 일러스트" width={160} height={160}
            className="w-20 rounded-full border border-track bg-mist md:w-40" />
          <p lang="en" className="eyebrow text-track md:mt-5">About / Youngchan Woo</p>
        </div>
        <div>
          <h1 className="display-font mb-5 text-5xl tracking-tight sm:text-6xl">우영찬</h1>
          <p className="text-xl leading-relaxed">러닝을 즐기고, 데이터를 탐구하며, 웹 서비스를 만듭니다.</p>
          <p className="mt-3 max-w-xl leading-7 text-muted">
            이곳에는 AI와 빅데이터를 전공하며 공부한 내용과 프로젝트에서 문제를 해결하며 배운 점을 기록합니다.
          </p>
        </div>
      </header>

      <section className={row}>
        <h2 className={heading} lang="en">Education</h2>
        <div>
          <p className="eyebrow text-track" lang="en">AI &amp; Big Data</p>
          <h3 className="mt-2 text-lg font-semibold">순천향대학교 · AI·빅데이터 전공</h3>
          <p className="text-sm text-muted">Soonchunhyang University · 2021.03 시작</p>
          <p className="mt-2 leading-7">데이터 분석 결과를 웹 서비스로 구현하는 방법에 관심을 두고 있습니다.</p>
          <h3 className="mt-6 text-lg font-semibold">LikeLion 프론트엔드 부트캠프</h3>
          <p className="text-sm text-muted">2025.02 – 2026.08</p>
          <Link className={jump} href="/projects/hobbism">최종 팀 프로젝트 Hobbism 보기 →</Link>
          <div id="csusm" className="mt-6 scroll-mt-24 border-l-2 border-track pl-5">
            <h3 className="text-lg font-semibold" lang="en">California State University San Marcos (CSUSM)</h3>
            <p className="mt-1 text-muted">미국 교환학생</p>
            <a className={jump} href="#korus">KORUS 장학 이력 보기 ↓</a>
          </div>
        </div>
      </section>

      <section id="korus" tabIndex={-1} className={row + " scroll-mt-24"}>
        <h2 className={heading} lang="en">Honors &amp; Scholarships</h2>
        <div className="bg-mist p-5 sm:p-8">
          <Award aria-hidden="true" className="mb-5 text-track" size={32} />
          <h3 className="text-xl font-semibold leading-snug">2026 | 한미 첨단분야 청년교류 지원사업 제5기 장학생</h3>
          <p className="mt-2 text-sm text-muted">산업통상부 · 한국산업기술진흥원 KIAT</p>
          <div lang="en" className="mt-5 border-t border-ink/20 pt-5">
            <p className="font-semibold">2026 | KORUS Scholarship Recipient, 5th Cohort</p>
            <p className="mt-1 text-sm text-muted">Korea Institute for Advancement of Technology</p>
          </div>
          <p className="mt-5 leading-7">
            CSUSM 교환학생으로서 전국 공모에 지원해 서류와 면접 심사를 거쳐 장학생으로 선발됐습니다. 미국에서 공부하는 STEM 분야 교환학생의 생활비를 지원하는 사업입니다.
          </p>
          <a href="#csusm" className={jump + " mt-2"}>CSUSM 교환학생 이력 보기 ↑</a>
        </div>
      </section>

      <section id="awards" className={row + " scroll-mt-24"}>
        <h2 className={heading} lang="en">Awards &amp; Competitions</h2>
        <div>
          <ul lang="en" className="divide-y divide-ink/20">
            {awards.map(([event, award]) => (
              <li className="py-4 first:pt-0" key={event}>
                <h3 className="font-semibold">{event}</h3>
                <p className="mt-1 text-track">{award}</p>
              </li>
            ))}
            <li className="pt-4">
              <Link href="/projects/bomnae-masil" className={jump}>
                Chuncheon Hackathon (Bomnae Masil) <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
              <p className="text-track">Effort Award</p>
              <p lang="ko" className="mt-1 text-sm text-muted">2026.07.31 – 08.01 · 춘천시 데이터 활용 해커톤</p>
            </li>
          </ul>
          <a className={jump + " mt-5"} href="https://github.com/ychanwoo">GitHub 이력 보기</a>
        </div>
      </section>

      <section id="projects" className={row + " scroll-mt-24"}>
        <h2 className={heading} lang="en">Projects</h2>
        <ul className="ml-1 border-l border-ink/30">
          {projects.map(({ slug, period, name, role, contribution }) => (
            <li key={slug} className="relative pb-8 pl-6 last:pb-0">
              <span className="absolute -left-1.5 top-1 size-3 rounded-full border-2 border-paper bg-track" aria-hidden="true" />
              <p className="eyebrow">{period}</p>
              <h3 className="text-xl">
                <Link className={jump} href={`/projects/${slug}`}>{name} <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </h3>
              <p className="font-semibold">{role}</p>
              <p className="mt-1 text-muted">{contribution}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={row}>
        <h2 className={heading}>기술 스택</h2>
        <div lang="en" className="space-y-3 leading-7">
          <p>JavaScript, TypeScript, React, Next.js, HTML/CSS, Tailwind CSS</p>
          <p>Python, NumPy, Pandas, R</p>
          <p>Git, GitHub, Node.js, Figma, Notion, VS Code, Google Colab, Postman, Supabase</p>
        </div>
      </section>

      <section className={row}>
        <h2 className={heading}>블로그 목적</h2>
        <ul className="list-disc space-y-2 pl-5 leading-7 marker:text-track">
          <li>AI와 빅데이터 전공에서 익힌 개념과 데이터 분석 방법</li>
          <li>TypeScript와 React, Next.js를 공부하며 정리한 원리와 예제</li>
          <li>프로젝트에서 마주한 오류의 원인과 해결 과정에서 배운 점</li>
        </ul>
      </section>
      <section className={row}>
        <h2 className={heading}>취미</h2>
        <p>러닝 · 해외 축구 시청 · 자기계발 독서</p>
      </section>
    </article>
  );
}
