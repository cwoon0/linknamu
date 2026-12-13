"use client";

type Props = { id: string; title: string; url: string; count: number; onVisit: (id: string) => void };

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

export default function LinkCard({ id, title, url, count, onVisit }: Props) {
  return (
    <a
      href={url}
      {...(url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      onClick={() => onVisit(id)}
      className="relative flex w-full items-center justify-center gap-2 rounded-3xl border border-white/70 bg-white/50 py-[1.125rem] pl-6 pr-16 text-center font-medium shadow-[0_8px_32px_-12px_rgba(30,64,120,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_12px_36px_-12px_rgba(30,64,120,0.32)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      <Icon id={id} />
      <span>{title}</span>
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-slate-400 dark:text-slate-500">
        {count.toLocaleString()}회
      </span>
    </a>
  );
}
