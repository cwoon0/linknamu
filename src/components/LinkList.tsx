"use client";

import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
};

const svgProps = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function InstagramIcon() {
  return (
    <svg {...svgProps} viewBox="0 0 24 24" className="h-5 w-5">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

/** 네모 말풍선 안에 "blog" */
function BlogIcon() {
  return (
    <svg {...svgProps} viewBox="0 0 32 26" className="h-[22px] w-7">
      <path d="M5 2h22a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H15l-5 5v-5H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z" />
      <text
        x="16"
        y="14.5"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
        fontFamily="sans-serif"
      >
        blog
      </text>
    </svg>
  );
}

/** 미니멀 우편함 */
function MailboxIcon() {
  return (
    <svg {...svgProps} viewBox="0 0 24 24" className="h-5 w-5">
      <path d="M3 16v-5a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v5z" />
      <path d="M8 11h8M12 16v6M8 22h8" />
    </svg>
  );
}

const icons = {
  instagram: InstagramIcon,
  blog: BlogIcon,
  mailbox: MailboxIcon,
};

export default function LinkList({ links }: Props) {
  function handleClick(id: string) {
    // 클릭 수는 화면에 보이지 않지만 서버에는 계속 기록 (실패해도 링크 이동은 막지 않음)
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: id }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <ul className="mt-12 flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleClick(link.id)}
            className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/60 bg-white/40 px-6 py-[18px] text-center text-[15px] font-medium tracking-tight shadow-[0_4px_20px_-8px_rgba(30,58,138,0.15)] backdrop-blur-xl transition duration-200 hover:-translate-y-px hover:bg-white/55 hover:shadow-[0_8px_24px_-8px_rgba(30,58,138,0.2)] dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none dark:hover:bg-white/10"
          >
            {link.icon && icons[link.icon]()}
            <span>{link.title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
