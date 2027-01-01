"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutNav({ sections }: { sections: readonly { id: string; label: string }[] }) {
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)!);
    function update() {
      const line = Math.max(110, window.innerHeight * .28);
      const section = targets.filter(el => el.getBoundingClientRect().top <= line).at(-1);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setCurrent(atEnd ? sections[sections.length - 1].id : section?.id ?? sections[0].id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  useEffect(() => {
    const row = nav.current;
    const link = row?.querySelector<HTMLElement>('[aria-current]');
    if (!row || !link || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2;
  }, [current]);

  return (
    <aside className="about-index">
      <p className="eyebrow lane-label text-track" lang="en">On this page</p>
      <nav ref={nav} className="about-nav" aria-label="소개 바로가기">
        {sections.map(({ id, label }) => (
          <a key={id} href={"#" + id} aria-current={current === id ? "location" : undefined}>{label}</a>
        ))}
      </nav>
    </aside>
  );
}
