"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";

function animateHome() {
  const title = document.querySelector("#brand-name");
  if (!title) return;
  const split = SplitText.create(title, { type: "words", aria: "none" });
  gsap.from(split.words, { yPercent: 35, opacity: 0, stagger: .09, duration: .65, ease: "power3.out" });
  gsap.from(".hero figure img", { clipPath: "circle(0% at 50% 50%)", duration: .85, ease: "power2.out" });
  gsap.from(".hero figure rect", { drawSVG: 0, duration: 1, stagger: .08 });

  document.querySelectorAll("#profile ul").forEach(trigger => {
    gsap.from(trigger.children, {
      scrollTrigger: { trigger, start: "top 94%", once: true },
      y: 18, opacity: .2, stagger: .055, duration: .46, clearProps: "opacity,transform",
    });
  });
  gsap.fromTo(".studio img", { scale: 1.08 }, {
    scale: 1, ease: "none",
    scrollTrigger: { trigger: ".studio", start: "top bottom", end: "bottom top", scrub: true },
  });
  return () => split.revert();
}

// Measure the stable parent and scale only its child. At the reading position
// the content rests at native size, never spilling into its neighbours.
function focusOnScroll(trigger: Element, content: Element) {
  const edge = { scale: .9 };
  gsap.timeline({
    defaults: { duration: .39, ease: "sine.inOut", force3D: false },
    scrollTrigger: { trigger, start: "top 98%", end: "bottom 8%", scrub: true },
  })
    .fromTo(content, edge, { scale: 1 })
    .to(content, edge, .61);
}

function scrollActionBlock(block: Element) {
  // The long project timeline advances one project at a time.
  const body = block.querySelector(".panel-body");
  if (body && !block.matches("#projects")) focusOnScroll(block, body);

  const rule = block.querySelector(".panel-rule");
  if (!rule) return;
  gsap.from(rule, {
    scaleX: 0, ease: "none",
    scrollTrigger: { trigger: block, start: "top 92%", end: "top 52%", scrub: true },
  });
}

function animateAbout() {
  const page = document.querySelector(".about-page");
  if (!page) return;
  page.querySelectorAll(".about-panel").forEach(scrollActionBlock);

  page.querySelectorAll(".project-stop").forEach(stop => {
    const link = stop.querySelector(".project-focus");
    if (link) focusOnScroll(stop, link);
    const dot = stop.querySelector(".project-dot");
    if (!dot) return;
    gsap.from(dot, {
      scale: .6, ease: "none",
      scrollTrigger: { trigger: stop, start: "top 90%", end: "top 60%", scrub: true },
    });
  });
}

function magneticContact() {
  const link = document.querySelector<HTMLAnchorElement>('#contact a[href^="mailto:"]');
  if (!link) return;
  const x = gsap.quickTo(link, "x", { duration: .3 });
  const y = gsap.quickTo(link, "y", { duration: .3 });
  const move = (event: PointerEvent) => {
    const box = link.getBoundingClientRect();
    x(((event.clientX - box.left) / box.width - .5) * 16);
    y(((event.clientY - box.top) / box.height - .5) * 10);
  };
  const reset = () => { x(0); y(0); };
  link.addEventListener("pointermove", move);
  link.addEventListener("pointerleave", reset);
  return () => {
    link.removeEventListener("pointermove", move);
    link.removeEventListener("pointerleave", reset);
  };
}

export default function PortfolioMotion() {
  const path = usePathname();
  const origin = useRef<{ path: string; box: DOMRect } | null>(null);
  const saved = useRef<{ from: string; to: string; top: number } | null>(null);
  const returning = useRef(false);
  useEffect(() => {
    const onBack = () => { returning.current = saved.current?.from === location.pathname; };
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Flip);
    const media = gsap.matchMedia();
    const start = origin.current;
    origin.current = null;
    const remember = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target.closest<HTMLAnchorElement>(".work-stage a, .archive-cover");
      if (!link) return;
      saved.current = { from: path, to: link.pathname, top: window.scrollY };
      const image = link.querySelector(".project-cover");
      const visible = image?.clientWidth ? image : document.querySelector(".work-preview .project-cover");
      if (visible) origin.current = { path: link.pathname, box: visible.getBoundingClientRect() };
    };
    document.addEventListener("click", remember, true);
    const previous = saved.current;
    let frame = 0;
    if (returning.current && previous?.from === path) {
      frame = requestAnimationFrame(() => {
        window.scrollTo({ top: previous.top, behavior: "instant" });
        ScrollTrigger.update();
        document.querySelector<HTMLElement>(`:is(.work-row, .archive-cover)[href="${previous.to}"]`)?.focus({ preventScroll: true });
        returning.current = false;
      });
    }
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const dispose = animateHome();
      const cover = document.querySelector<HTMLElement>("article header .project-cover");
      if (cover && start?.path === path) {
        // Reconstruct the old viewport position after Next resets the page scroll.
        const { left, top, width, height } = start.box;
        const end = cover.getBoundingClientRect();
        gsap.set(cover, { x: left - end.left, y: top - end.top, scaleX: width / end.width,
          scaleY: height / end.height, transformOrigin: "0 0" });
        const state = Flip.getState(cover);
        gsap.set(cover, { clearProps: "transform,transformOrigin" });
        Flip.from(state, { scale: true, duration: .55, ease: "power3.inOut" });
        gsap.from(window.innerWidth < 1024 ? ".project-detail header > div:first-child > *" : "article header > div:first-child", { opacity: 0, y: 12, delay: .2, duration: .4 });
      } else if (path !== "/") {
        gsap.from("main", { opacity: .55, duration: .3, clearProps: "opacity" });
      }
      const line = document.querySelector(".history-line");
      if (line) gsap.from(line, { scaleY: 0, transformOrigin: "top", ease: "none",
        scrollTrigger: { trigger: line.parentElement, start: "top 80%", end: "bottom 55%", scrub: true } });
      animateAbout();
      return dispose;
    });
    media.add("(width < 1024px) and (height < 650px) and (prefers-reduced-motion: no-preference)", () => {
      // Short screens keep inline previews, so focus each row as it crosses the viewport.
      document.querySelectorAll(".work-stage ol > li").forEach(trigger => {
        const row = trigger.querySelector(".work-row");
        if (!row) return;
        gsap.timeline({
          scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: true },
        }).fromTo(row, { scale: .92, opacity: .6 }, { scale: 1, opacity: 1, ease: "sine.inOut" })
          .to(row, { scale: .92, opacity: .6, ease: "sine.inOut" });
      });
    });
    media.add("(width < 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const entries = document.querySelectorAll(
        ".archive-entry, .project-story .tech-use, .project-story .work-item, .project-detail .case-step, #latest li"
      );
      entries.forEach(trigger => {
        // Keep the hash target at its final position while its contents enter.
        const content = trigger.matches(".archive-entry") ? trigger.children : trigger;
        gsap.from(content, {
          opacity: .55, y: 22, ease: "none",
          scrollTrigger: { trigger, start: "top 98%", end: "top 74%", scrub: true },
        });
      });
      document.querySelectorAll(".project-detail .time-bar").forEach(trigger => {
        gsap.from(trigger, {
          scaleX: 0, ease: "none",
          scrollTrigger: { trigger, start: "top 98%", end: "top 78%", scrub: true },
        });
      });
    });
    media.add("(hover: hover) and (prefers-reduced-motion: no-preference)", magneticContact);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", remember, true);
      media.revert();
    };
  }, [path]);
  return null;
}
