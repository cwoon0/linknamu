import type { Profile as ProfileData } from "@/data/profile";

const photoFrame =
  "h-44 w-44 rounded-full border-4 border-white/80 shadow-[0_12px_32px_-10px_rgba(30,58,138,0.35),0_2px_6px_rgba(30,58,138,0.08)] dark:border-white/15 dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.6)]";

export default function Profile({ name, bio, image }: Omit<ProfileData, "links">) {
  return (
    <section className="flex flex-col items-center text-center">
      {image ? (
        <div className={`relative overflow-hidden bg-white ${photoFrame}`}>
          {/* 사진을 원 안에 축소해 배치 (어깨가 보이도록). 위치는 top 값으로 조절 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={`${name} 프로필 사진`}
            className="absolute left-1/2 top-[12%] h-full w-auto max-w-none -translate-x-1/2"
          />
        </div>
      ) : (
        <div
          aria-hidden
          className={`flex items-center justify-center bg-white/60 text-7xl font-bold text-slate-400 dark:bg-white/10 dark:text-slate-500 ${photoFrame}`}
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-8 text-[26px] font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
        {bio}
      </p>
    </section>
  );
}
