"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져온다
  useEffect(() => {
    fetch("/api/click", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        // 받는 동안 이미 눌린 클릭이 있으면 그만큼 더해 둔다
        if (data?.counts) setCounts((local) => mergeCounts(data.counts, local));
      })
      .catch(() => {});
  }, []);

  const handleVisit = (id: string) => {
    setCounts((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })); // 즉시 반영
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 새 탭 이동 중에도 요청 유지
    }).catch(() => {});
  };

  return (
    <ul className="flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard id={link.id} title={link.title} url={link.url} count={counts[link.id] ?? 0} onVisit={handleVisit} />
        </li>
      ))}
    </ul>
  );
}

function mergeCounts(server: Record<string, number>, local: Record<string, number>) {
  const out = { ...server };
  for (const [id, n] of Object.entries(local)) out[id] = (out[id] ?? 0) + n;
  return out;
}
