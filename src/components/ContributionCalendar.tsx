"use client";

import { profiles } from "@/lib/profiles";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import type { Contribution } from "@/lib/github-calendar";
import "./contributions.css";

function label({ date, count }: Contribution) {
  return `${date.replaceAll("-", ".")} · 기여 ${count}건`;
}

export default function ContributionCalendar({ days, archived }: { days: Contribution[]; archived: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [selected, select] = useState(days.length - 1);
  const [hover, setHover] = useState<number>();
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const current = days[hover ?? selected] ?? days[days.length - 1];

  useLayoutEffect(() => {
    const el = viewport.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [days]);

  return (
    <section className="page-band activity" aria-labelledby="activity-title">
      <div data-scroll-focus="" className="activity-sheet">
        <div className="flex items-center justify-between gap-2">
          <p className="eyebrow flex items-center gap-2"><Github size={17} aria-hidden /> GitHub</p>
          <a className="inline-flex min-h-11 items-center gap-1 font-mono text-sm hover:text-track"
            href={profiles.GitHub} target="_blank" rel="me noopener noreferrer">
            @ychanwoo <ArrowUpRight size={17} aria-hidden /><span className="sr-only">GitHub 새 탭</span>
          </a>
        </div>
        <div className="activity-heading">
          <h2 id="activity-title" className="display-font tracking-tight">
            <span className="text-track">{total.toLocaleString("en-US")}</span> contributions
          </h2>
          <p className="text-sm text-muted">
            {archived ? "저장된 기록" : "최근 1년"} · {days[0].date.replaceAll("-", ".")} – {days[days.length - 1].date.replaceAll("-", ".")}
          </p>
        </div>
        <div className="activity-chart">
          <div className="activity-weekdays" aria-hidden="true"><span>월</span><span>수</span><span>금</span></div>
          <div className="activity-window" ref={viewport} role="group" aria-label="일별 기여 기록. 방향키로 날짜 이동">
            <div className="activity-grid" style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}
              onPointerLeave={() => setHover(undefined)}>
              {days.map(({ date }, i) => {
                const column = Math.floor((i + offset) / 7) + 1;
                if (!date.endsWith("-01") || weeks - column < 2) return null;
                return <span key={date} aria-hidden style={{ gridColumn: column, gridRow: 1 }}>{Number(date.slice(5, 7))}월</span>;
              })}
              {days.map((day, i) => (
                <button key={day.date} type="button" aria-label={label(day)} data-level={day.level}
                  tabIndex={i === selected ? 0 : -1}
                  style={{ gridColumn: Math.floor((i + offset) / 7) + 1, gridRow: (i + offset) % 7 + 2 }}
                  onPointerEnter={event => { if (event.pointerType === "mouse") setHover(i); }}
                  onClick={() => select(i)}
                  onFocus={() => { setHover(undefined); select(i); }}
                  onKeyDown={event => {
                    const steps: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
                    const next = i + steps[event.key];
                    if (!Number.isFinite(next)) return;
                    event.preventDefault();
                    const target = viewport.current?.querySelectorAll("button")[next];
                    if (target) {
                      target.focus({ preventScroll: true });
                      target.scrollIntoView({ block: "nearest", inline: "nearest" });
                    }
                  }} />
              ))}
            </div>
          </div>
        </div>
        <div className="activity-caption">
          <output className="tabular-nums">{label(current)}</output>
          <div className="activity-key" aria-hidden="true">Less
            {[0, 1, 2, 3, 4].map(level => <i key={level} data-level={level} />)} More
          </div>
        </div>
      </div>
    </section>
  );
}
