"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
  initialCounts: Record<string, number>;
};

export default function LinkList({ links, initialCounts }: Props) {
  const [counts, setCounts] = useState(initialCounts);

  function handleClick(id: string) {
    // 화면 즉시 반영 후 서버에 기록 (실패해도 링크 이동은 막지 않음)
    setCounts((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: id }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <ul className="mt-8 flex flex-col gap-6">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleClick(link.id)}
            className="flex items-center justify-between rounded-xl border-2 border-neutral-800 px-5 py-4 font-medium transition hover:-translate-y-0.5 hover:bg-neutral-100 dark:border-neutral-300 dark:hover:bg-neutral-800"
          >
            <span>{link.title}</span>
            <span className="text-sm font-normal text-neutral-500 dark:text-neutral-400">
              {(counts[link.id] ?? 0).toLocaleString()}회
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
