"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, BadgePlus, CircleFadingArrowUp, Goal, Lock, type LucideIcon } from "lucide-react";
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
  { icon: Goal, title: "Daily", text: "매일 5km 이상 달리기" },
  { icon: BadgePlus, title: "Monthly", text: "배움을 꾸준히 기록하기" },
  { icon: CircleFadingArrowUp, title: "Yearly", text: "하나 이상의 프로젝트를 완성하기" },
];

function StackGrid({ items }: { items: typeof frontend }) {
  return <div className="grid grid-cols-2 gap-px overflow-hidden border border-black/10 bg-black/10 sm:grid-cols-4">
    {items.map((tech) => <motion.div key={tech.name} whileHover={{ y: -3 }} className="group flex min-h-28 items-center gap-3 bg-[#f5f2ed] p-4 transition-colors hover:bg-[#e8e1dc]">
      <Image src={tech.img} alt="" width={32} height={32} className="object-contain" />
      <span className="text-sm text-[#62616a] group-hover:text-[#202027]">{tech.name}</span>
    </motion.div>)}
  </div>;
}

export default function RootPage() {
  return <div className="overflow-hidden bg-[#f5f2ed]">
    <section className="relative flex min-h-[calc(100svh-4.5rem)] items-end border-b border-black/15 bg-[#d9d4df] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-7xl bg-white/40" />
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.35fr_.65fr] lg:items-end">
        <div className="max-w-3xl">
          <p className="eyebrow mb-7">Frontend developer · Seoul</p>
          <h1 className="display-font text-5xl leading-[0.96] tracking-[-0.055em] sm:text-7xl lg:text-[6.5rem]">Building quiet,<br /><em className="font-normal">useful</em> experiences.</h1>
          <p className="mt-8 max-w-md text-base leading-7 text-[#4d4e57]">안녕하세요, 우영찬입니다. 사용자에게 자연스럽고 오래 남는 인터페이스를 만들며, 그 과정의 생각과 배움을 기록합니다.</p>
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
        <p className="mt-7 max-w-xl leading-8 text-[#62616a]">새로운 기술을 빠르게 익히되, 화면 위에서는 복잡함을 덜어내는 일을 좋아합니다. 개발 과정에서 마주한 문제와 해결의 실마리를 이 공간에 차분히 쌓아갑니다.</p>
        <div className="mt-16 space-y-10">
          <div><div className="mb-4 flex items-baseline justify-between"><h3 className="display-font text-2xl">Frontend</h3><span className="text-xs text-[#62616a]">01 — 07</span></div><StackGrid items={frontend} /></div>
          <div><div className="mb-4 flex items-baseline justify-between"><h3 className="display-font text-2xl">Data &amp; tools</h3><span className="text-xs text-[#62616a]">01 — 04</span></div><StackGrid items={data} /></div>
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
      <div className="mx-auto max-w-7xl"><div className="mb-12 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow mb-4">Selected work</p><h2 className="display-font text-5xl tracking-tight">Projects archive</h2></div><p className="max-w-xs text-sm leading-6 text-[#62616a]">작은 아이디어를 실제로 사용할 수 있는 경험으로 옮긴 작업들입니다.</p></div>
        <div className="grid border-l border-t border-black/15 md:grid-cols-3">
          <article className="group flex min-h-80 flex-col border-b border-r border-black/15 bg-[#c7b77e] p-7 transition-colors hover:bg-[#b77169]"><span className="text-xs">01 / 03</span><h3 className="display-font mt-auto text-4xl">Hobbism</h3><p className="mt-4 max-w-xs text-sm leading-6">취미를 매개로 사람과 쇼핑을 연결하는 커뮤니티 플랫폼.</p><Link href="https://hobbism.vercel.app/" target="_blank" className="mt-8 inline-flex items-center gap-2 text-sm underline underline-offset-4">Visit project <ArrowUpRight size={15}/></Link></article>
          {["02 / 03", "03 / 03"].map((number) => <article key={number} className="flex min-h-80 flex-col items-center justify-center border-b border-r border-black/15 bg-[#ebe7e1] p-7 text-center"><span className="self-start text-xs">{number}</span><Lock size={32} strokeWidth={1} className="mb-5 text-[#62616a]"/><h3 className="display-font text-3xl">Coming soon</h3><p className="mt-3 text-sm text-[#62616a]">새로운 작업을 준비하고 있습니다.</p></article>)}
        </div>
      </div>
    </section>
  </div>;
}
