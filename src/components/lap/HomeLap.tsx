"use client";

import { useEffect, useRef } from "react";
import Landscape from "./Landscape";
import Stride from "./Stride";
import "./lap.css";

const splits = ["Intro", "Profile", "Projects", "Dev Log", "Finish"];

export default function HomeLap() {
  const lap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = lap.current!;
    const course = root.closest(".journey")!;
    const distance = root.querySelector(".lap-distance")!;
    const chapter = root.querySelector(".lap-chapter")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let stops: number[] = [];
    let frame = 0;

    // Smooth wheel steps without intercepting scroll or replaying long anchor jumps.
    let position = window.scrollY;
    let lastTime = 0;
    function paint(time: number) {
      frame = 0;
      const target = Math.max(0, window.scrollY);
      const delta = target - position;
      const elapsed = Math.min(32, time - lastTime);
      lastTime = time;
      if (reduce.matches || Math.abs(delta) < .5 || Math.abs(delta) > innerHeight / 2) {
        position = target;
      } else {
        position += delta * (1 - Math.exp(-elapsed / 48));
        schedule();
      }
      const y = position;
      const index = stops.slice(1, 4).filter(stop => y >= stop).length;
      const span = Math.max(1, stops[index + 1] - stops[index]);
      const fraction = Math.min(1, Math.max(0, (y - stops[index]) / span));
      const progress = y >= stops[4] - 1 ? 4 : index + fraction;
      const meters = Math.floor(progress * 100);
      const digits = String(meters).padStart(3, "0");
      const label = splits[Math.floor(progress)];
      if (distance.textContent !== digits) distance.textContent = digits;
      if (chapter.textContent !== label) chapter.textContent = label;
      root.style.setProperty("--remaining", String(1 - progress / 4));
      if (reduce.matches) return;
      root.style.setProperty("--travel", `${-100 * progress}%`);
      root.style.setProperty("--depth", `${-50 * progress}%`);
      root.style.setProperty("--stride", `${-(progress * 8 % 1)}s`);
      root.style.setProperty("--compact", String(Math.min(1, y / 320)));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function measure() {
      const header = document.querySelector("header")!.offsetHeight;
      // Use layout offsets so animated transforms don't shift the checkpoints.
      const origin = course.getBoundingClientRect().top + window.scrollY - header;
      stops = [0, ...["#profile", "#projects", ".activity"].map(selector =>
        course.querySelector<HTMLElement>(selector)!.offsetTop + origin
      ), document.documentElement.scrollHeight - window.innerHeight];
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(course);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduce.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduce.removeEventListener("change", measure);
    };
  }, []);

  return <div className="lap" ref={lap} aria-hidden="true" lang="en">
    <div className="lap-sky"><Landscape /></div>
    <div className="lap-track">
      <div className="lap-markers">
        {splits.map((name, i) => <div key={name}>
          <span>{i === 0 ? "Start" : i === 4 ? "Finish" : i * 100 + " m"}</span>
        </div>)}
      </div>
    </div>
    <Stride />
    <div className="lap-clock">
      <svg viewBox="0 0 66 38" fill="none" stroke="currentColor">
        <defs><path id="lap-outline" pathLength="1" d="M33 34H18a15 15 0 0 1 0 -30H48a15 15 0 0 1 0 30Z"/></defs>
        <use href="#lap-outline" opacity=".55" strokeWidth="2"/>
        <use href="#lap-outline" strokeWidth="4" strokeDasharray="1" strokeDashoffset="var(--remaining,1)"/>
        <path d="M33 29v9"/>
      </svg>
      <div>
        <div className="lap-chapter">Intro</div>
        <span className="lap-distance">000</span> / 400 m
      </div>
    </div>
  </div>;
}
