type Props = { title: string; artist: string; url: string };

export default function MusicCard({ title, artist, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${artist} - ${title} 유튜브에서 듣기`}
      className="mx-auto mt-7 flex w-full max-w-xs items-center gap-3 rounded-full border border-white/70 bg-white/50 px-5 py-2.5 text-left shadow-[0_8px_24px_-12px_rgba(30,64,120,0.25)] backdrop-blur-xl transition duration-300 hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <span className="text-xl" aria-hidden>
        🎵
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{artist}</span>
      </span>
      <span className="text-xs text-sky-600 dark:text-sky-300" aria-hidden>
        ▶ YouTube
      </span>
    </a>
  );
}
