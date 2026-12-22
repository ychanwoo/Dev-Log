import LatestPosts from "@/components/LatestPosts";
import { projects, type Project, type ProjectSlug } from "@/lib/projects";
import BrandPortrait from "@/components/BrandPortrait";
import Image from "next/image";
import { Award, ArrowDownRight, ArrowUpRight, BadgePlus, CircleFadingArrowUp, Goal, MapPin, ScanLine, ShoppingBag, type LucideIcon } from "lucide-react";
import Link from "next/link";
import * as motion from "framer-motion/client";

const frontend = [
  { name: "HTML", img: "/tech/html.png" }, { name: "CSS", img: "/tech/css.png" },
  { name: "Tailwind CSS", img: "/tech/tailwindcss.png" }, { name: "JavaScript", img: "/tech/javascript.png" },
  { name: "TypeScript", img: "/tech/typescript.png" }, { name: "React", img: "/tech/react.png" },
  { name: "Next.js", img: "/tech/nextjs.png" },
];
const data = [
  { name: "Python", img: "/tech/python.png" }, { name: "Pandas", img: "/tech/pandas.png" },
  { name: "NumPy", img: "/tech/numpy.png" }, { name: "R", img: "/tech/r.png" },
];
const goals: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Goal, title: "Running", text: "한 달에 200km 달리기" },
  { icon: BadgePlus, title: "Monthly", text: "배움을 꾸준히 기록하기" },
  { icon: CircleFadingArrowUp, title: "Yearly", text: "하나 이상의 프로젝트를 완성하기" },
];

const featured = ["shoeplan", "bomnae-masil", "hobbism"] as const satisfies readonly ProjectSlug[];
const projectStyles: Record<typeof featured[number], { icon: LucideIcon; tone: string }> = {
  "shoeplan": { icon: ScanLine, tone: "from-[#e2b8b2] via-lane to-[#c98f89]" },
  "bomnae-masil": { icon: MapPin, tone: "from-[#d7c788] via-[#c7b77e] to-[#a99a62]" },
  "hobbism": { icon: ShoppingBag, tone: "from-mist via-mist to-[#beb7c8]" },
};

function StackGrid({ items }: { items: typeof frontend }) {
  const accents = ["#d8a8a2", "#c7b77e", "#c8c1d2", "#b8c7c0", "#d7c788", "#cfb5b0", "#bfc8d6"];
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
    {items.map((tech, index) => <motion.div key={tech.name} whileHover={{ y: -6, rotate: index % 2 ? 1 : -1 }} transition={{ type: "spring", stiffness: 320, damping: 18 }} className="group relative min-h-36 overflow-hidden rounded-xl border border-black/10 bg-[#faf8f4] p-4 shadow-[3px_4px_0_rgba(32,32,39,0.12)] transition-shadow hover:shadow-[6px_8px_0_rgba(32,32,39,0.17)]">
      <div className="absolute -right-5 -top-7 h-22 w-22 rounded-full opacity-55 blur-[1px]" style={{ backgroundColor: accents[index % accents.length] }} />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 bg-white/65 shadow-sm"><Image src={tech.img} alt="" width={27} height={27} className="object-contain" /></div><span className="text-[0.62rem] tracking-[0.16em] text-muted">{String(index + 1).padStart(2, "0")}</span></div>
        <div><div className="mb-2 h-px w-full bg-black/10"><div className="h-px w-2/3 bg-ink/50 transition-all duration-300 group-hover:w-full" /></div><span className="text-sm font-medium text-ink">{tech.name}</span></div>
      </div>
    </motion.div>)}
  </div>;
}

function ProjectArtwork({ project }: { project: Project }) {
  if (project.slug === "shoeplan") {
    return <div className="relative h-36 overflow-hidden border border-ink/20 bg-[#f7e4e1]/45">
      <div className="absolute left-1/2 top-1/2 h-26 w-26 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/30" />
      <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/45" />
      <div className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
      <div className="absolute inset-y-0 left-[52%] w-px bg-ink/55 shadow-[0_0_18px_5px_rgba(32,32,39,0.18)]" />
      <span className="absolute bottom-3 left-3 text-[0.62rem] tracking-[0.18em] text-ink/65">WEAR SCAN / 01</span>
    </div>;
  }

  if (project.slug === "bomnae-masil") {
    return <div className="relative h-36 overflow-hidden border border-ink/20 bg-[#eee4b9]/45">
      <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(32,32,39,.45)_1px,transparent_1px),linear-gradient(90deg,rgba(32,32,39,.45)_1px,transparent_1px)] [background-size:30px_30px]" />
      <div className="absolute left-[18%] top-[28%] h-3 w-3 rounded-full bg-ink shadow-[0_0_0_5px_rgba(32,32,39,.16)]" />
      <div className="absolute bottom-[25%] right-[22%] h-3 w-3 rounded-full bg-track shadow-[0_0_0_5px_rgba(183,113,105,.18)]" />
      <svg viewBox="0 0 320 140" className="absolute inset-0 h-full w-full" aria-hidden="true"><path d="M58 42 C110 18, 135 120, 236 92" fill="none" stroke="rgba(32,32,39,.6)" strokeDasharray="5 6" strokeWidth="1.4" /></svg>
      <span className="absolute bottom-3 left-3 text-[0.62rem] tracking-[0.18em] text-ink/65">CITY QUEST / 02</span>
    </div>;
  }

  return <div className="relative h-36 overflow-hidden border border-ink/20 bg-[#eeeaf1]/55 p-4">
    <div className="grid h-full grid-cols-[1.25fr_.75fr] gap-2">
      <div className="rounded-sm border border-ink/25 bg-white/35 p-3"><div className="h-2 w-12 bg-ink/55" /><div className="mt-3 h-9 rounded-sm bg-[#c7b77e]/70" /><div className="mt-2 h-2 w-3/4 bg-ink/20" /></div>
      <div className="space-y-2"><div className="h-10 rounded-sm border border-ink/25 bg-lane/55" /><div className="h-10 rounded-sm border border-ink/25 bg-ink/80" /></div>
    </div>
    <span className="absolute bottom-3 left-3 text-[0.62rem] tracking-[0.18em] text-ink/65">HOBBY FEED / 03</span>
  </div>;
}

export default function RootPage() {
  return <div className="overflow-hidden bg-paper">
    <section aria-labelledby="brand-name" className="border-b border-ink/20 px-gutter py-section">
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

    <LatestPosts />

    <section className="grid border-b border-black/15 lg:grid-cols-[.78fr_1.22fr]">
      <div className="relative min-h-80 overflow-hidden border-b border-black/15 lg:min-h-[44rem] lg:border-b-0 lg:border-r">
        <Image src="/about.jpg" alt="작업 공간" fill className="object-cover grayscale-[12%]" />
      </div>
      <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <p className="eyebrow mb-7">About</p>
        <h2 className="display-font max-w-xl text-4xl leading-tight tracking-tight sm:text-5xl">From running data to web services.</h2>
        <p className="mt-7 max-w-xl leading-8 text-muted">러닝을 하다 보면 운동화를 언제 바꿔야 할지 궁금해집니다. ShoePlan에서는 주행 거리와 AI가 분석한 밑창 마모 패턴을 한눈에 볼 수 있도록 만들었습니다.</p>
        <div className="mt-16 space-y-10">
          <div><div className="mb-4 flex items-baseline justify-between"><h3 className="display-font text-2xl">Frontend</h3><span className="text-xs text-muted">01 — 07</span></div><StackGrid items={frontend} /></div>
          <div><div className="mb-4 flex items-baseline justify-between"><h3 className="display-font text-2xl">Data &amp; AI</h3><span className="text-xs text-muted">01 — 04</span></div><StackGrid items={data} /></div>
        </div>
      </div>
    </section>

    <section className="bg-ink px-5 py-16 text-paper sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl"><p className="eyebrow mb-12 text-[#aaa6b0]">A small practice</p>
        <div className="grid gap-10 md:grid-cols-3 md:gap-0">
          {goals.map(({ icon: GoalIcon, title, text }, index) => <div key={title} className="border-[#55525e] md:border-l md:px-10 first:md:border-l-0 first:md:pl-0"><span className="text-xs text-[#aaa6b0]">0{index + 1}</span><GoalIcon size={42} strokeWidth={1} className="my-9 text-lane"/><h3 className="display-font text-3xl">{title}</h3><p className="mt-3 text-sm text-[#bcb8c1]">{text}</p></div>)}
        </div>
      </div>
    </section>

    <section id="projects" className="scroll-mt-18 border-b border-black/15 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl"><div className="mb-12 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow mb-4">Selected work</p><h2 className="display-font text-5xl tracking-tight">Projects archive</h2></div><Link href="/projects" className="brand-action">전체 프로젝트 보기 <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {featured.map((slug, index) => {
            const project = projects.find(item => item.slug === slug)!;
            const { icon: ProjectIcon, tone } = projectStyles[slug];
            const number = String(index + 1).padStart(2, "0");
            return <motion.article key={project.slug} whileHover={{ y: -7 }} transition={{ type: "spring", stiffness: 280, damping: 19 }} className={`group relative flex min-h-[34rem] flex-col overflow-hidden border border-ink/20 bg-gradient-to-br p-5 shadow-[5px_6px_0_rgba(32,32,39,0.12)] transition-shadow duration-300 hover:shadow-[9px_11px_0_rgba(32,32,39,0.2)] sm:p-6 ${tone}`}>
              <div className="pointer-events-none absolute -right-6 -top-12 select-none text-[10rem] font-black leading-none tracking-tighter text-ink/[0.055] transition-transform duration-500 group-hover:translate-x-[-8px] group-hover:translate-y-2">{number}</div>
              <div className="relative flex items-start justify-between gap-4">
                <span className="rounded-full border border-ink/25 bg-paper/40 px-2.5 py-1 text-[0.65rem] tracking-[0.14em]">{number} / {String(featured.length).padStart(2, "0")}</span>
                <ProjectIcon size={24} strokeWidth={1.25} aria-hidden="true" />
              </div>
              <div className="relative mt-6">
                <ProjectArtwork project={project} />
                <p className="eyebrow mt-6 text-ink/60">{project.label}</p>
                <h3 className="display-font mt-3 text-4xl tracking-tight">{project.name}</h3>
                <p className="mt-2 text-xs text-ink/65">{project.period}</p>
                <p className="mt-6 text-sm leading-6 text-ink/80">{project.description}</p>
              </div>
              <div className="relative mt-auto border-t border-ink/20 pt-5">
                <p className="text-sm leading-6 text-ink/85">{project.contribution}</p>
                {project.award && <p className="mt-4 text-xs font-semibold tracking-wide text-ink">{project.award}</p>}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => <span key={item} className="border border-ink/25 bg-paper/20 px-2.5 py-1 text-[0.68rem] tracking-wide">{item}</span>)}
                </div>
                <Link href={`/projects/${project.slug}`} className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium transition-transform group-hover:translate-x-1">프로젝트 상세 보기 <ArrowUpRight size={14}/></Link>
              </div>
            </motion.article>;
          })}
        </div>
      </div>
    </section>
  </div>;
}
