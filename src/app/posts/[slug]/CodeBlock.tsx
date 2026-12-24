"use client";

import { useRef, useState, type ComponentPropsWithoutRef } from "react";
import { Copy } from "lucide-react";

export default function CodeBlock(props: ComponentPropsWithoutRef<"pre">) {
  const block = useRef<HTMLPreElement>(null);
  const [message, setMessage] = useState("");
  const language = props.className?.match(/language-([\w-]+)/)?.[1] ?? "code";

  async function copy() {
    try {
      await navigator.clipboard.writeText(block.current?.textContent ?? "");
      setMessage("복사 완료");
    } catch {
      setMessage("직접 선택해 주세요");
    }
  }

  return (
    <div className="not-prose my-7 overflow-hidden rounded-xl bg-[#182132] text-[#eef3f9]">
      <div className="flex items-center justify-between gap-3 border-b border-white/20 px-4 text-xs">
        <span className="font-mono uppercase tracking-widest">{language}</span>
        <button type="button" onClick={copy} onBlur={() => setMessage("")}
          className="inline-flex min-h-11 items-center gap-2 hover:underline">
          <Copy size={14} aria-hidden="true" />
          <span aria-live="polite">{message || "코드 복사"}</span>
        </button>
      </div>
      <pre {...props} ref={block} tabIndex={0} />
    </div>
  );
}
