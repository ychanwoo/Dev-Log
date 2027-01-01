"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export default function CopyCode({ source }: { source: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setMessage("복사 완료");
    } catch {
      setMessage("직접 선택해 주세요");
    }
  }

  return (
    <button type="button" onClick={copy} onBlur={() => setMessage("")}
      className="inline-flex min-h-11 items-center gap-2 hover:text-track hover:underline">
      <Copy size={14} aria-hidden="true" />
      <span aria-live="polite">{message || "코드 복사"}</span>
    </button>
  );
}
