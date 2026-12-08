import type { Profile as ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: Omit<ProfileData, "links">) {
  return (
    <section className="flex flex-col items-center text-center">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`${name} 프로필 사진`}
          className="h-44 w-44 rounded-full border-2 border-neutral-300 object-cover dark:border-neutral-600"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-44 w-44 items-center justify-center rounded-full border-2 border-neutral-300 bg-neutral-100 text-7xl font-bold text-neutral-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-8 text-2xl font-bold">{name}</h1>
      <p className="mt-1 text-neutral-600 dark:text-neutral-400">{bio}</p>
    </section>
  );
}
