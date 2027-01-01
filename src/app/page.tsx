import { profiles } from "@/lib/profiles";
import { absolute, author, preview } from "@/lib/site";
import StructuredData from "@/components/StructuredData";
import HomeLap from "@/components/lap/HomeLap";
import ContributionCalendar from "@/components/ContributionCalendar";
import { getCalendar } from "@/lib/github-calendar";
import Image from "next/image";
import Link from "next/link";
import { Award, ArrowDownRight, ArrowUpRight, BadgePlus, CircleFadingArrowUp, Goal, type LucideIcon } from "lucide-react";
import LatestPosts from "@/components/LatestPosts";
import BrandPortrait from "@/components/BrandPortrait";
import TechStack from "@/components/TechStack";
import ProjectIndex from "./projects/ProjectIndex";

export const metadata = preview({
  path: "/", title: "우영찬 Youngchan Woo — Dev Log",
  description: "AI와 빅데이터를 전공하는 우영찬의 포트폴리오와 블로그. 프로젝트와 전공 공부, 문제 해결 과정을 기록합니다.",
  image: "/og/home.png", imageAlt: "400m 트랙 출발선과 우영찬의 프로필",
});

const goals: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Goal, title: "Running", text: "한 달에 200km 달리기" },
  { icon: BadgePlus, title: "Monthly", text: "배움을 꾸준히 기록하기" },
  { icon: CircleFadingArrowUp, title: "Yearly", text: "하나 이상의 프로젝트를 완성하기" },
];

export default async function RootPage() {
  const calendar = await getCalendar();
  return <div className="journey">
    <StructuredData data={{
      "@type": "Person", name: author, alternateName: "Youngchan Woo",
      url: absolute("/"), image: absolute("/profile.png"),
      sameAs: Object.values(profiles),
    }} />
    <HomeLap />
    <section aria-labelledby="brand-name" className="hero px-gutter py-section">
      <div data-scroll-focus="" className="mx-auto grid max-w-[74rem] items-center gap-12 lg:min-h-[65svh] lg:grid-cols-[1.25fr_1fr]">
        <div>
          <ul aria-label="관심 분야" lang="en" className="hero-topics mb-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {["AI & Machine Learning", "Data Analysis", "Web Development"].map((topic) => (
              <li key={topic} className="flex items-center gap-2">
                {topic}
              </li>
            ))}
          </ul>
          <h1 id="brand-name" lang="en" className="display-font text-[clamp(3.25rem,14vw,8.25rem)] leading-[0.91] tracking-[-0.055em] lg:text-[clamp(5rem,8.5vw,7.25rem)]">
            Youngchan<br /><em className="font-normal text-track">Woo</em>
            <span lang="ko" className="ml-5 inline-block font-sans text-[0.25em] font-medium tracking-normal">우영찬</span>
          </h1>
          <p className="mt-7 max-w-[32rem] text-base leading-[1.8] text-muted">
            러닝을 좋아하는 AI·빅데이터 전공자 우영찬입니다.{" "}
            <span className="block">데이터를 분석하고 그 결과를 웹 서비스로 만듭니다.</span>
          </p>
          <Link href="/about#korus" lang="en" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-track/60 underline-offset-4 hover:text-track">
            <Award aria-hidden="true" size={19} className="shrink-0 text-track" />
            2026 KORUS Scholar · KIAT
            <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
          </Link>
          <div className="mt-6 flex flex-wrap gap-5">
            <Link href="/posts" className="brand-action brand-action-primary">블로그 읽기 <ArrowUpRight size={16} /></Link>
            <a href="#contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-track">연락하기 <ArrowDownRight size={16} /></a>
          </div>
        </div>
        <BrandPortrait />
      </div>
    </section>

    <section id="profile" className="grid border-b border-black/15 lg:grid-cols-[.78fr_1.22fr]">
      <div className="studio relative mx-5 min-h-80 sm:mx-8 lg:ml-[6vw] lg:mr-0 overflow-hidden border-b border-black/15 lg:min-h-[44rem] lg:border-b-0 lg:border-r">
        <div className="absolute inset-0">
          <Image src="/canyon.webp" alt="노을이 물든 협곡을 바라보며 바위에 앉아 있는 우영찬의 뒷모습" fill sizes="(min-width:1024px) 33vw, (min-width:640px) calc(100vw - 4rem), calc(100vw - 2.5rem)" className="object-cover object-[63%_64%]" />
        </div>
      </div>
      <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="flow-root">
          <div data-scroll-focus="">
            <p className="eyebrow mb-7">About</p>
            <h2 className="display-font max-w-xl text-4xl leading-tight tracking-tight sm:text-5xl">From running data to web services.</h2>
            <p className="mt-7 max-w-xl leading-8 text-muted">러닝을 하다 보면 운동화를 언제 바꿔야 할지 궁금해집니다. ShoePlan에서는 주행 거리와 AI가 분석한 밑창 마모 패턴을 한눈에 볼 수 있도록 만들었습니다.</p>
            <Link href="/about" className="my-6 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-track">소개와 이력 보기 <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
        <TechStack cards />
      </div>
    </section>

    <section className="page-band">
      <h2 className="eyebrow mb-6 text-track">A small practice</h2>
      <div data-scroll-focus="" className="grid gap-8 sm:grid-cols-3">
        {goals.map(({ icon: Icon, title, text }) => (
          <div key={title} className="practice">
            <Icon size={28} strokeWidth={1.4} className="text-track" aria-hidden="true" />
            <h3 className="display-font mt-4 text-3xl">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>

    <section id="projects" className="page-band scroll-mt-18">
      <div className="mb-8">
        <div data-scroll-focus="" className="flex flex-wrap items-center justify-between gap-5">
          <h2 className="display-font text-5xl tracking-tight sm:text-6xl">Projects</h2>
          <Link href="/projects" className="brand-action">전체 프로젝트 보기 <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <ProjectIndex />
    </section>
    <ContributionCalendar {...calendar} />
    <LatestPosts />
  </div>;
}
