"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, BadgePlus, CircleFadingArrowUp, Github, Goal, MapPin, ScanLine, ShoppingBag, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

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

const projects = [
  {
    number: "01 / 03",
    name: "ShoePlan",
    label: "AI-powered running-shoe care",
    period: "Feb — May 2026",
    icon: ScanLine,
    tone: "from-[#e2b8b2] via-[#d8a8a2] to-[#c98f89]",
    description: "A service for managing running-shoe lifespan through YOLO-based outsole-wear pattern analysis.",
    contribution: "Built the product experience around mileage tracking and AI wear analysis.",
    stack: ["Next.js", "FastAPI", "YOLO", "ONNX Runtime", "Supabase"],
    href: "https://github.com/ychanwoo/ShoePlan",
  },
  {
    number: "02 / 03",
    name: "Bomnae Masil",
    label: "Local experience & quest platform",
    period: "Jul 31 — Aug 1, 2026",
    icon: MapPin,
    tone: "from-[#d7c788] via-[#c7b77e] to-[#a99a62]",
    description: "A Chuncheon Hackathon project for discovering local experiences and transit-friendly quests.",
    contribution: "Shaped a visitor journey that connects small businesses, local stories, and movement through the city.",
    stack: ["Hackathon", "Local data", "Service design"],
    award: "Effort Award · Chuncheon Data Utilization Hackathon",
    href: "https://github.com/ychanwoo/bomnae-masil",
  },
  {
    number: "03 / 03",
    name: "Hobbism",
    label: "Hobby commerce & community",
    period: "Jul — Aug 2025",
    icon: ShoppingBag,
    tone: "from-[#e6e1e9] via-[#d9d4df] to-[#beb7c8]",
    description: "A hobby-centered platform combining shopping, community feeds, character growth, and live commerce.",
    contribution: "Built core commerce and community features in a five-person team.",
    stack: ["React", "TypeScript", "Next.js"],
    href: "https://github.com/ychanwoo/Hobbism",
  },
];

function StackGrid({ items }: { items: typeof frontend }) {
  const accents = ["#d8a8a2", "#c7b77e", "#c8c1d2", "#b8c7c0", "#d7c788", "#cfb5b0", "#bfc8d6"];
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
    {items.map((tech, index) => <motion.div key={tech.name} whileHover={{ y: -6, rotate: index % 2 ? 1 : -1 }} transition={{ type: "spring", stiffness: 320, damping: 18 }} className="group relative min-h-36 overflow-hidden rounded-xl border border-black/10 bg-[#faf8f4] p-4 shadow-[3px_4px_0_rgba(32,32,39,0.12)] transition-shadow hover:shadow-[6px_8px_0_rgba(32,32,39,0.17)]">
      <div className="absolute -right-5 -top-7 h-22 w-22 rounded-full opacity-55 blur-[1px]" style={{ backgroundColor: accents[index % accents.length] }} />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 bg-white/65 shadow-sm"><Image src={tech.img} alt="" width={27} height={27} className="object-contain" /></div><span className="text-[0.62rem] tracking-[0.16em] text-[#62616a]">{String(index + 1).padStart(2, "0")}</span></div>
        <div><div className="mb-2 h-px w-full bg-black/10"><div className="h-px w-2/3 bg-[#202027]/50 transition-all duration-300 group-hover:w-full" /></div><span className="text-sm font-medium text-[#202027]">{tech.name}</span></div>
      </div>
    </motion.div>)}
  </div>;
}

function ProjectArtwork({ project }: { project: (typeof projects)[number] }) {
  if (project.name === "ShoePlan") {
    return <div className="relative h-36 overflow-hidden border border-[#202027]/20 bg-[#f7e4e1]/45">
      <div className="absolute left-1/2 top-1/2 h-26 w-26 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#202027]/30" />
      <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#202027]/45" />
      <div className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#202027]" />
      <div className="absolute inset-y-0 left-[52%] w-px bg-[#202027]/55 shadow-[0_0_18px_5px_rgba(32,32,39,0.18)]" />
      <span className="absolute bottom-3 left-3 text-[0.62rem] tracking-[0.18em] text-[#202027]/65">WEAR SCAN / 01</span>
    </div>;
  }

  if (project.name === "Bomnae Masil") {
    return <div className="relative h-36 overflow-hidden border border-[#202027]/20 bg-[#eee4b9]/45">
      <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(32,32,39,.45)_1px,transparent_1px),linear-gradient(90deg,rgba(32,32,39,.45)_1px,transparent_1px)] [background-size:30px_30px]" />
      <div className="absolute left-[18%] top-[28%] h-3 w-3 rounded-full bg-[#202027] shadow-[0_0_0_5px_rgba(32,32,39,.16)]" />
      <div className="absolute bottom-[25%] right-[22%] h-3 w-3 rounded-full bg-[#b77169] shadow-[0_0_0_5px_rgba(183,113,105,.18)]" />
      <svg viewBox="0 0 320 140" className="absolute inset-0 h-full w-full" aria-hidden="true"><path d="M58 42 C110 18, 135 120, 236 92" fill="none" stroke="rgba(32,32,39,.6)" strokeDasharray="5 6" strokeWidth="1.4" /></svg>
      <span className="absolute bottom-3 left-3 text-[0.62rem] tracking-[0.18em] text-[#202027]/65">CITY QUEST / 02</span>
    </div>;
  }

  return <div className="relative h-36 overflow-hidden border border-[#202027]/20 bg-[#eeeaf1]/55 p-4">
    <div className="grid h-full grid-cols-[1.25fr_.75fr] gap-2">
      <div className="rounded-sm border border-[#202027]/25 bg-white/35 p-3"><div className="h-2 w-12 bg-[#202027]/55" /><div className="mt-3 h-9 rounded-sm bg-[#c7b77e]/70" /><div className="mt-2 h-2 w-3/4 bg-[#202027]/20" /></div>
      <div className="space-y-2"><div className="h-10 rounded-sm border border-[#202027]/25 bg-[#d8a8a2]/55" /><div className="h-10 rounded-sm border border-[#202027]/25 bg-[#202027]/80" /></div>
    </div>
    <span className="absolute bottom-3 left-3 text-[0.62rem] tracking-[0.18em] text-[#202027]/65">HOBBY FEED / 03</span>
  </div>;
}

export default function RootPage() {
  return <div className="overflow-hidden bg-[#f5f2ed]">
    <section className="relative flex min-h-[calc(100svh-4.5rem)] items-end border-b border-black/15 bg-[#d9d4df] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-7xl bg-white/40" />
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.35fr_.65fr] lg:items-end">
        <div className="max-w-3xl">
          <p className="eyebrow mb-7">Frontend developer · Cheonan</p>
          <h1 className="display-font text-5xl leading-[0.96] tracking-[-0.055em] sm:text-7xl lg:text-[6.5rem]">Building quiet,<br /><em className="font-normal">useful</em> experiences.</h1>
          <p className="mt-8 max-w-md text-base leading-7 text-[#4d4e57]">안녕하세요, 우영찬입니다.<br />사용자에게 자연스럽고 오래 남는 인터페이스를 만들고,<br />그 과정의 생각과 배움을 기록합니다.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/posts" className="inline-flex items-center gap-2 rounded-full bg-[#202027] px-5 py-3 text-sm text-white transition-all hover:-translate-y-0.5 hover:bg-[#b77169]">Read Dev Log <ArrowUpRight size={15} /></Link>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-[#202027]/40 px-5 py-3 text-sm transition-colors hover:bg-white/45">Contact <ArrowDownRight size={15} /></a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xs justify-self-end lg:max-w-sm">
          <div className="absolute -inset-4 border border-white/45" />
          <Image src="/profile.png" alt="우영찬 프로필 사진" width={420} height={420} priority className="relative aspect-square w-full object-cover grayscale-[15%]" />
          <p className="mt-3 text-right text-xs tracking-wide text-[#62616a]">01 — PERSONAL ARCHIVE</p>
        </div>
      </div>
    </section>

    <section className="grid border-b border-black/15 lg:grid-cols-[.78fr_1.22fr]">
      <div className="relative min-h-80 overflow-hidden border-b border-black/15 lg:min-h-[44rem] lg:border-b-0 lg:border-r">
        <Image src="/about.jpg" alt="작업 공간" fill className="object-cover grayscale-[12%]" />
      </div>
      <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <p className="eyebrow mb-7">About</p>
        <h2 className="display-font max-w-xl text-4xl leading-tight tracking-tight sm:text-5xl">Simple interfaces, considered details.</h2>
        <p className="mt-7 max-w-xl leading-8 text-[#62616a]">새로운 기술을 빠르게 익히되, 화면 위에서는 복잡함을 덜어내는 일을 좋아합니다.<br />개발 과정에서 마주한 문제와 해결의 실마리를 이 공간에 차분히 쌓아갑니다.</p>
        <div className="mt-16 space-y-10">
          <div><div className="mb-4 flex items-baseline justify-between"><h3 className="display-font text-2xl">Frontend</h3><span className="text-xs text-[#62616a]">01 — 07</span></div><StackGrid items={frontend} /></div>
          <div><div className="mb-4 flex items-baseline justify-between"><h3 className="display-font text-2xl">Data &amp; AI</h3><span className="text-xs text-[#62616a]">01 — 04</span></div><StackGrid items={data} /></div>
        </div>
      </div>
    </section>

    <section className="bg-[#202027] px-5 py-16 text-[#f5f2ed] sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl"><p className="eyebrow mb-12 text-[#aaa6b0]">A small practice</p>
        <div className="grid gap-10 md:grid-cols-3 md:gap-0">
          {goals.map(({ icon: GoalIcon, title, text }, index) => <div key={title} className="border-[#55525e] md:border-l md:px-10 first:md:border-l-0 first:md:pl-0"><span className="text-xs text-[#aaa6b0]">0{index + 1}</span><GoalIcon size={42} strokeWidth={1} className="my-9 text-[#d8a8a2]"/><h3 className="display-font text-3xl">{title}</h3><p className="mt-3 text-sm text-[#bcb8c1]">{text}</p></div>)}
        </div>
      </div>
    </section>

    <section id="projects" className="scroll-mt-18 border-b border-black/15 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl"><div className="mb-12 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow mb-4">Selected work</p><h2 className="display-font text-5xl tracking-tight">Projects archive</h2></div><p className="whitespace-nowrap text-xs leading-6 text-[#62616a]">작은 아이디어를 실제로 사용할 수 있는 경험으로 옮긴 작업들입니다.</p></div>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {projects.map((project) => {
            const ProjectIcon = project.icon;
            return <motion.article key={project.name} whileHover={{ y: -7 }} transition={{ type: "spring", stiffness: 280, damping: 19 }} className={`group relative flex min-h-[34rem] flex-col overflow-hidden border border-[#202027]/20 bg-gradient-to-br p-5 shadow-[5px_6px_0_rgba(32,32,39,0.12)] transition-shadow duration-300 hover:shadow-[9px_11px_0_rgba(32,32,39,0.2)] sm:p-6 ${project.tone}`}>
              <div className="pointer-events-none absolute -right-6 -top-12 select-none text-[10rem] font-black leading-none tracking-tighter text-[#202027]/[0.055] transition-transform duration-500 group-hover:translate-x-[-8px] group-hover:translate-y-2">{project.number.slice(0, 2)}</div>
              <div className="relative flex items-start justify-between gap-4">
                <span className="rounded-full border border-[#202027]/25 bg-[#f5f2ed]/40 px-2.5 py-1 text-[0.65rem] tracking-[0.14em]">{project.number}</span>
                <ProjectIcon size={24} strokeWidth={1.25} aria-hidden="true" />
              </div>
              <div className="relative mt-6">
                <ProjectArtwork project={project} />
                <p className="eyebrow mt-6 text-[#202027]/60">{project.label}</p>
                <h3 className="display-font mt-3 text-4xl tracking-tight">{project.name}</h3>
                <p className="mt-2 text-xs text-[#202027]/65">{project.period}</p>
                <p className="mt-6 text-sm leading-6 text-[#202027]/80">{project.description}</p>
              </div>
              <div className="relative mt-auto border-t border-[#202027]/20 pt-5">
                <p className="text-sm leading-6 text-[#202027]/85">{project.contribution}</p>
                {project.award && <p className="mt-4 text-xs font-semibold tracking-wide text-[#202027]">{project.award}</p>}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => <span key={item} className="border border-[#202027]/25 bg-[#f5f2ed]/20 px-2.5 py-1 text-[0.68rem] tracking-wide">{item}</span>)}
                </div>
                <Link href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 border-b border-[#202027] pb-1 text-sm font-medium transition-transform group-hover:translate-x-1">View repository <Github size={15}/><ArrowUpRight size={14}/></Link>
              </div>
            </motion.article>;
          })}
        </div>
      </div>
    </section>
  </div>;
}
