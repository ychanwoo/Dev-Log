"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/posts" },
];

export default function Header() {
  const segments = useSelectedLayoutSegments();
  const route = segments.join("/");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  // The deployment can pre-render / as /index. Use the route tree on both renders.
  const current = segments.length ? `/${segments[0]}` : "/";

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 border-b border-ink/15 bg-paper"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="px-gutter">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)} className="site-name mr-auto flex items-center gap-3" aria-label="Youngchan Woo 홈">
            <svg aria-hidden="true" width="32" height="36" viewBox="0 0 32 36" className="text-track">
              <g transform="rotate(35 16 18)" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="5" y="2" width="22" height="32" rx="11" />
                <rect x="10" y="7" width="12" height="22" rx="6" />
                <circle cx="27" cy="16" r="2" fill="currentColor" />
              </g>
            </svg>
            <span className="display-font text-2xl tracking-tight">Youngchan Woo</span>
          </Link>
          <button
            type="button"
            className="theme-switch relative mr-1 grid size-11 shrink-0 place-items-center rounded-full border border-ink/20 hover:text-track md:order-last md:mr-0 md:ml-7"
            onClick={() => {
              const root = document.documentElement;
              const next = root.dataset.theme === "dark" ? "light" : "dark";
              root.dataset.theme = next;
              try {
                localStorage.setItem("devlog-theme", next);
              } catch {
                // The current tab still switches when storage is blocked.
              }
            }}
          >
            <Moon aria-hidden="true" size={19} strokeWidth={1.7} />
            <Sun aria-hidden="true" size={20} strokeWidth={1.7} />
            <span className="sr-only switch-dark">다크 모드로 전환</span>
            <span className="sr-only switch-light">라이트 모드로 전환</span>
          </button>
          <button
            ref={toggle}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-ink/25 md:hidden"
            aria-controls="site-nav"
            aria-expanded={open}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav
            id="site-nav"
            aria-label="주요 메뉴"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto border-y border-ink/15 bg-paper px-gutter py-3 shadow-lg md:static md:flex md:max-h-none md:flex-row md:gap-7 md:overflow-visible md:border-0 md:p-0 md:shadow-none`}
          >
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={current === href ? (segments.length > 1 ? "location" : "page") : undefined}
                className="flex min-h-12 items-center gap-2 text-base font-medium text-muted hover:text-track aria-[current]:text-track md:text-sm"
              >
                {current === href && <span className="size-1.5 rounded-full bg-track" aria-hidden="true" />}
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
