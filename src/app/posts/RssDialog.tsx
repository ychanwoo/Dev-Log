"use client";

import { Copy, Rss, X } from "lucide-react";
import { useRef, useState } from "react";
import "./rss.css";

export default function RssDialog({ feed }: { feed: string }) {
  const trigger = useRef<HTMLAnchorElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const last = useRef<HTMLAnchorElement>(null);
  const address = useRef<HTMLSpanElement>(null);
  const session = useRef(0);
  const [notice, setNotice] = useState("");

  async function copy() {
    const token = ++session.current;
    try {
      await navigator.clipboard.writeText(feed);
      if (session.current === token) setNotice("주소를 복사했어요.");
    } catch {
      if (session.current !== token) return;
      setNotice("복사하지 못했어요. 주소를 직접 선택해 복사해 주세요.");
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
    }
  }

  return (
    <>
      <a ref={trigger} href="/rss.xml" type="application/rss+xml" aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-track underline-offset-4 hover:underline"
        onClick={event => {
          const dialog = modal.current;
          if (!dialog?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setNotice("");
          dialog.showModal();
          close.current?.focus({ preventScroll: true });
        }}>
        <Rss aria-hidden="true" size={16} /> RSS 구독
      </a>
      <dialog ref={modal} aria-labelledby="rss-title" aria-describedby="rss-help"
        className="rss-sheet m-auto border border-ink/40 bg-paper px-5 pb-6 pt-3 text-ink sm:px-9 sm:pb-9 sm:pt-5"
        onClose={() => {
          session.current++;
          trigger.current?.focus({ preventScroll: true });
        }}
        onKeyDown={event => {
          if (event.key !== "Tab") return;
          if (event.shiftKey && event.target === close.current) {
            event.preventDefault();
            last.current?.focus();
          } else if (!event.shiftKey && event.target === last.current) {
            event.preventDefault();
            close.current?.focus();
          }
        }}>
        <div className="flex items-center justify-between border-b border-ink/30 pb-2">
          <span className="display-font flex items-center gap-2 text-xl" lang="en">
            <svg aria-hidden="true" width="22" height="25" className="text-current" viewBox="0 0 32 36">
              <g transform="rotate(35 16 18)" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="5" y="2" width="22" height="32" rx="11" />
                <rect x="10" y="7" width="12" height="22" rx="6" />
                <circle cx="27" cy="16" r="2" fill="currentColor" />
              </g>
            </svg>
            Dev Log
          </span>
          <button type="button" ref={close} aria-label="닫기" onClick={() => modal.current?.close()}
            className="grid size-11 place-items-center hover:text-track"><X size={22} strokeWidth={1.5} aria-hidden="true" /></button>
        </div>
        <h2 id="rss-title" className="mt-7 text-3xl tracking-tight">
          <span className="display-font text-5xl italic">RSS</span> 구독
        </h2>
        <p id="rss-help" className="mt-4 leading-7 text-muted">
          새 글이 올라오면 RSS 리더에서 확인할 수 있어요.<br />
          아래 주소를 복사해 사용 중인 RSS 리더에 추가해 주세요.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-3 border-y border-ink/30 py-3">
          <span ref={address} className="min-w-0 select-all text-base [overflow-wrap:anywhere]">{feed}</span>
          <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">
            <Copy size={16} aria-hidden="true" /> 복사
          </button>
        </div>
        <p role="status" className="min-h-7 pt-1 text-sm text-muted">{notice}</p>
        <a ref={last} href={"https://feedly.com/i/subscription/feed/" + encodeURIComponent(feed)}
          target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
          Feedly에서 바로 구독하기 ↗<span className="sr-only"> (새 탭)</span>
        </a>
      </dialog>
    </>
  );
}
