"use client";

import { useState } from "react";

type Props = { id: string; title: string; url: string; initialCount?: number };

export default function LinkCard({ id, title, url, initialCount = 0 }: Props) {
  const [count, setCount] = useState(initialCount);

  const handleClick = () => {
    setCount((c) => c + 1); // 낙관적 업데이트
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 새 탭 이동 중에도 요청 유지
    }).catch(() => {});
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
    >
      <span>{title}</span>
      <span className="text-xs font-normal text-blue-500">{count.toLocaleString()}회</span>
    </a>
  );
}
