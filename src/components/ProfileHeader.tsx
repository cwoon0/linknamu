"use client";

type Props = { name: string; bio: string; image?: string };

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex w-full flex-col items-center px-2 text-center">
      <div className="relative flex aspect-square w-full max-w-[18rem] items-center justify-center overflow-hidden rounded-full bg-white text-5xl font-bold text-sky-700 shadow-[0_24px_48px_-16px_rgba(30,64,120,0.35),0_8px_16px_-8px_rgba(30,64,120,0.2),inset_0_-8px_16px_rgba(30,64,120,0.06)] ring-[6px] ring-white/80 dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] dark:ring-white/10 sm:max-w-[20rem]">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={`${name} 프로필 사진`}
            className="absolute left-1/2 top-0 z-10 h-full w-[75%] -translate-x-1/2 object-cover object-top"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        ) : null}
        <span className="absolute inset-0 -z-0 flex items-center justify-center">{name.charAt(0)}</span>
      </div>
      <h1 className="mt-8 text-3xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">{bio}</p>
    </header>
  );
}
