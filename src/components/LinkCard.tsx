"use client";

import { useState } from "react";

type Props = { id: string; title: string; url: string; initialCount?: number };

const iconClass = "h-5 w-5 shrink-0 text-blue-500";

function Icon({ id }: { id: string }) {
  switch (id) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".6" />
        </svg>
      );
    case "blog": // 네모 안에 N
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M9 16V8l6 8V8" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    default:
      return null;
  }
}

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
      {...(url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 rounded-3xl border border-white/70 bg-white/50 px-6 py-[1.125rem] text-center font-medium shadow-[0_8px_32px_-12px_rgba(30,64,120,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_12px_36px_-12px_rgba(30,64,120,0.32)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      <Icon id={id} />
      <span>{title}</span>
      <span className="text-xs font-normal text-blue-500">{count.toLocaleString()}회</span>
    </a>
  );
}
