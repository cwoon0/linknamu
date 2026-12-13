type Props = { title: string; artist: string; url: string };

export default function MusicCard({ title, artist, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${artist} - ${title} 유튜브에서 듣기`}
      className="mx-auto mt-4 flex w-full max-w-xs items-center gap-3 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-blue-900 dark:bg-blue-950"
    >
      <span className="text-xl" aria-hidden>
        🎵
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{artist}</span>
      </span>
      <span className="text-xs text-blue-600 dark:text-blue-300" aria-hidden>
        ▶ YouTube
      </span>
    </a>
  );
}
