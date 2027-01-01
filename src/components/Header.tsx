"use client";

import { BookMarked, CircleUserRound, House, Moon, PanelsTopLeft, Search, Sun } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { Fragment, useEffect, useRef } from "react";
import "./header.css";

const links = [
  { label: "Home", href: "/", Icon: House },
  { label: "About", href: "/about", Icon: CircleUserRound },
  { label: "Projects", href: "/projects", Icon: PanelsTopLeft },
  { label: "Blog", href: "/posts", Icon: BookMarked },
];

export default function Header() {
  const segments = useSelectedLayoutSegments();
  const current = segments.length ? "/" + segments[0] : "/";
  const search = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) ||
          event.altKey || event.shiftKey || event.isComposing || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      search.current?.click();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <nav id="site-nav" aria-label="주요 메뉴">
        {links.map(({ label, href, Icon }) => (
          <Fragment key={href}>
            <Link href={href} aria-label={label}
              aria-current={current === href ? (segments.length > 1 ? "location" : "page") : undefined}>
              <Icon aria-hidden="true" size={17} />
              {href !== "/" && <span>{label}</span>}
            </Link>
            {href === "/" && <i aria-hidden="true" />}
          </Fragment>
        ))}
        <i aria-hidden="true" />
        <Link ref={search} href="/posts#post-search" aria-label="블로그 검색"
          aria-keyshortcuts="Meta+K Control+K" className="search-link"
          onClick={event => {
            const field = document.getElementById("post-search");
            if (field && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
              event.preventDefault();
              field.scrollIntoView({ block: "center" });
              field.focus({ preventScroll: true });
            }
          }}>
          <Search size={18} aria-hidden="true" /><kbd>⌘</kbd><kbd>K</kbd>
        </Link>
        <i aria-hidden="true" />
        <button type="button" className="theme-switch relative" onClick={() => {
          const root = document.documentElement;
          const next = root.dataset.theme === "dark" ? "light" : "dark";
          root.dataset.theme = next;
          try { localStorage.setItem("devlog-theme", next); } catch { /* storage unavailable */ }
        }}>
          <Moon aria-hidden="true" size={17} />
          <Sun aria-hidden="true" size={18} />
          <span className="sr-only switch-dark">다크 모드로 전환</span>
          <span className="sr-only switch-light">라이트 모드로 전환</span>
        </button>
      </nav>
    </header>
  );
}
