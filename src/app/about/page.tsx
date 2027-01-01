import { profiles } from "@/lib/profiles";
import { preview } from "@/lib/site";
import "./about.css";
import Image from "next/image";
import AboutNav from "./AboutNav";
import TechStack from "@/components/TechStack";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/projects";

const awards = [
  ["AWS DeepRacer Autonomous Driving Competition", "Excellence Award"],
  ["Daejeon-Chungnam Public Data Utilization Startup Competition", "Excellence Award"],
  ["Medical No-show Data Prediction Competition", "Encouragement Award"],
];

export const metadata = preview({
  path: "/about", image: "/og/about.png",
  title: "About",
  description: "AI와 빅데이터를 전공하는 우영찬의 CSUSM 교환학생 경험, KORUS 장학 이력과 프로젝트를 소개합니다.",
});

const sections = [
  { id: "bio", label: "소개" },
  { id: "education", label: "학력" },
  { id: "korus", label: "장학" },
  { id: "awards", label: "수상" },
  { id: "certifications", label: "자격증" },
  { id: "projects", label: "프로젝트" },
  { id: "tools", label: "기술 스택" },
  { id: "purpose", label: "블로그 목적" },
  { id: "hobbies", label: "취미" },
] as const;

function Panel({ id, title, children }: { id: typeof sections[number]["id"]; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="about-panel" aria-labelledby={id + "-heading"} tabIndex={-1}>
      <span className="panel-rule" aria-hidden="true" />
      <div className="panel-body">
        <h2 id={id + "-heading"} className="panel-heading display-font" lang="en">
          <span className="eyebrow text-track" aria-hidden="true">
            {String(sections.findIndex(section => section.id === id) + 1).padStart(2, "0")}
          </span>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
const jump = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-track/60 underline-offset-4 hover:text-track";

export default function AboutPage() {
  return (
    <article className="about-page mx-auto max-w-7xl px-gutter pb-12">
      <AboutNav sections={sections} />
      <div className="min-w-0">
        <header className="about-intro" id="bio" tabIndex={-1}>
          <div>
            <p lang="en" className="eyebrow text-track">01 &nbsp; / &nbsp; About me</p>
            <h1 className="display-font" lang="en">Youngchan <em className="text-track">Woo</em></h1>
          </div>
          <div className="about-photo">
            <Image src="/canyon.webp" alt="노을이 물든 협곡을 바라보는 우영찬" fill priority
              sizes="(max-width: 640px) 28vw, 260px" className="object-cover object-[54%_64%]" />
          </div>
          <div className="about-bio">
            <p className="text-lg font-semibold tracking-tight sm:text-xl">안녕하세요, 우영찬입니다.</p>
            <p className="mt-2 leading-7 text-muted">러닝을 좋아하고 AI와 빅데이터를 공부합니다. <br className="hidden lg:block" />
              러닝화를 언제 바꿔야 할지 궁금해서, 주행 거리와 <br className="hidden lg:block" />
              밑창 마모를 함께 볼 수 있는 ShoePlan을 만들었습니다.</p>
            <div className="socials">
              <a href={profiles.GitHub} rel="me"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>
              <a href={profiles.LinkedIn} rel="me"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>
              <a href="mailto:wooych4931@gmail.com"><Mail size={16} /> Email <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </header>
        <Panel id="education" title="Education">
          <ul className="schools">
            <li id="csusm">
              <span><Image unoptimized src="/education/csusm.jpg" alt="" width={38} height={22} /></span>
              <div>
                <h3 lang="en">California State University San Marcos</h3>
                <a href="#korus" aria-label="미국 교환학생 · CSUSM 장학 이력 보기">미국 교환학생 · CSUSM <ArrowUpRight size={14} /></a>
              </div>
              <time dateTime="2026">2026 Fall</time>
            </li>
            <li>
              <span><Image unoptimized src="/education/likelion.png" alt="" width={30} height={30} /></span>
              <div>
                <h3>LikeLion 프론트엔드 부트캠프</h3>
                <Link href="/projects/hobbism">프론트엔드 개발 · 팀 프로젝트 Hobbism <ArrowUpRight size={14} /></Link>
              </div>
              <p>2025.02 – 2026.08</p>
            </li>
            <li>
              <span><Image src="/education/sch.png" alt="" width={38} height={38} /></span>
              <div><h3>순천향대학교</h3><p>AI·빅데이터 전공</p></div>
              <time dateTime="2021-03">2021.03 입학</time>
            </li>
          </ul>
        </Panel>

        <Panel id="korus" title="Scholarship">
          <div>
            <div className="honor-line">
              <span><Image src="/education/korus-70.png" alt="" width={46} height={46} /></span>
              <span className="honor-label">
                <strong>한미 첨단분야 청년교류 지원사업 제5기 장학생</strong>
                <span>KORUS Scholar · 한국산업기술진흥원 KIAT</span>
              </span>
              <time dateTime="2026">2026</time>
            </div>
            <div className="scholarship my-5">
              <p className="text-sm text-muted">산업통상부 · 한국산업기술진흥원 KIAT</p>
              <div lang="en" className="mt-5">
                <p className="display-font text-xl">2026 | KORUS Scholarship Recipient, 5th Cohort</p>
                <p className="mt-1 text-sm text-muted">Korea Institute for Advancement of Technology</p>
              </div>
              <p className="mt-5 leading-7">
                CSUSM 교환학생으로서 전국 공모에 지원해 서류와 면접 심사를 거쳐 장학생으로 선발됐습니다. 미국에서 공부하는 STEM 분야 교환학생의 생활비를 지원하는 사업입니다.
              </p>
              <a href="#csusm" className={jump + " mt-2"}>CSUSM 교환학생 이력 보기 ↑</a>
            </div>
          </div>
        </Panel>

        <Panel id="awards" title="Awards">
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
            <a className={jump + " mt-5"} href={profiles.GitHub} rel="me">GitHub 이력 보기</a>
          </div>
        </Panel>

        <Panel id="certifications" title="Certifications">
          <div>
            <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span lang="en" className="display-font text-3xl tracking-tight text-track">ADsP</span>
              <span className="text-lg font-semibold">제48회 데이터 분석 준전문가</span>
            </h3>
            <p className="mt-2 text-sm font-medium"><time dateTime="2026-03-06">2026.03.06</time> 취득</p>
            <p className="mt-3 text-sm leading-6 text-muted">한국데이터산업진흥원(KDATA) · 국가공인 민간자격</p>
          </div>
        </Panel>

        <Panel id="projects" title="Projects">
          <ul className="project-history relative ml-1 border-l border-ink/30">
            <li aria-hidden="true" className="history-line absolute -left-px inset-y-0 w-px bg-track" />
            {projects.map(({ slug, period, name, role, contribution }) => (
              <li key={slug} className="project-stop">
                <span aria-hidden="true" className="project-dot" />
                <Link className="project-focus" href={`/projects/${slug}`}>
                  <p className="eyebrow">{period}</p>
                  <h3 className="display-font flex items-center justify-between gap-3">
                    {name} <ArrowUpRight size={20} aria-hidden="true" />
                  </h3>
                  <p className="font-semibold">{role}</p>
                  <p className="mt-1 leading-6 text-muted">{contribution}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel id="tools" title="Tech Stack">
          <TechStack />
        </Panel>

        <Panel id="purpose" title="Writing">
          <ul className="list-disc space-y-2 pl-5 leading-7 marker:text-track">
            <li>AI와 빅데이터 전공에서 익힌 개념과 데이터 분석 방법</li>
            <li>TypeScript와 React, Next.js를 공부하며 정리한 원리와 예제</li>
            <li>프로젝트에서 마주한 오류의 원인과 해결 과정에서 배운 점</li>
          </ul>
        </Panel>
        <Panel id="hobbies" title="Interests">
          <p>러닝 · 해외 축구 시청 · 러닝 기록 분석</p>
        </Panel>
        <a href="/licenses/education.txt" className="inline-block py-3 text-xs text-muted underline">학교 및 기관 로고 출처</a>
      </div>
    </article>
  );
}
