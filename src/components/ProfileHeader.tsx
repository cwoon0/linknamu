"use client";

type Props = { name: string; bio: string; image?: string };

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-5xl font-bold text-blue-700 ring-4 ring-white dark:bg-blue-900 dark:text-blue-200 dark:ring-slate-800 sm:h-48 sm:w-48">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={`${name} 프로필 사진`}
            className="relative z-10 h-full w-full object-cover"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        ) : null}
        <span className="absolute inset-0 -z-0 flex items-center justify-center">{name.charAt(0)}</span>
      </div>
      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">{bio}</p>
    </header>
  );
}
