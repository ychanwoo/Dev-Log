"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Tools } from "@/components/TechStack";
import { projects } from "@/lib/projects";
import { ProjectMark } from "./ProjectMark";

export default function ProjectIndex() {
  const container = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [hover, setHover] = useState<number>();
  const [focus, setFocus] = useState<number>();
  const active = focus ?? hover ?? position;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const mobile = "(width < 1024px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)";
    const desktop = "(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)";
    media.add(mobile, () => {
      const stage = container.current;
      if (!stage) return;
      // Warm the responsive sources before fast swipes replace the active preview.
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        stage.querySelectorAll<HTMLImageElement>(".work-inline img").forEach(image => {
          image.loading = "eager";
        });
      }, { rootMargin: "900px 0px" });
      observer.observe(stage);
      return () => observer.disconnect();
    });
    media.add(`${desktop}, ${mobile}`, () => {
      const timeline = { index: 0 };
      gsap.to(timeline, {
        index: projects.length - 1, ease: "none",
        onUpdate: () => setPosition(Math.round(timeline.index)),
        scrollTrigger: {
          trigger: container.current, start: "top 80px", end: "bottom bottom",
          scrub: 0.32, invalidateOnRefresh: true, onUpdate: () => { setHover(undefined); setFocus(undefined); },
        },
      });
    });
    return () => media.revert();
  }, []);

  return (
    <div className="work-scroll" ref={container}>
      <div className="work-stage" onPointerLeave={() => setHover(undefined)}>
        <ol>
          {projects.map((project, index) => (
            <li key={project.slug} data-distance={Math.min(2, Math.abs(index - active))}>
              <Link href={`/projects/${project.slug}`} className="work-row group"
                onPointerMove={e => { if (e.pointerType === "mouse") setHover(index); }}
                onFocus={() => { setFocus(index); setHover(index); }} onBlur={() => setFocus(undefined)}>
                <span className="eyebrow text-track">0{index + 1}</span>
                <h3 className="display-font text-4xl tracking-tight group-hover:text-track">{project.name}</h3>
                <ArrowUpRight className="ml-auto" aria-hidden="true" />
                <div className="work-inline">
                  <ProjectInfo index={index} />
                </div>
              </Link>
            </li>
          ))}
        </ol>
        <Link key={active} className="work-preview" href={`/projects/${projects[active].slug}`}
          aria-label={projects[active].name + " 상세 보기"}>
          <ProjectInfo index={active} />
        </Link>
      </div>
    </div>
  );
}

function ProjectInfo({ index }: { index: number }) {
  const project = projects[index];
  return (
    <>
      <ProjectMark slug={project.slug} />
      <p className="eyebrow mt-5 text-track">{project.period} · {project.role}</p>
      <p className="mt-3 leading-7">{project.description}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{project.contribution}</p>
      <div className="my-4"><Tools items={project.stack} /></div>
      <span className="inline-flex items-center gap-2 font-semibold">상세 보기 <ArrowUpRight size={18} aria-hidden="true" /></span>
    </>
  );
}
