import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import MusicCard from "@/components/MusicCard";
import { links, music, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/mongodb";

export const dynamic = "force-dynamic"; // 클릭 수를 항상 최신으로

export default async function Home() {
  const counts = await getClickCounts();
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-14 sm:px-8">
      <ThemeToggle />
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <MusicCard title={music.title} artist={music.artist} url={music.url} />
      <hr className="my-10 border-0 border-t border-slate-900/5 dark:border-white/10" />
      <ul className="flex flex-col gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard id={link.id} title={link.title} url={link.url} initialCount={counts[link.id] ?? 0} />
          </li>
        ))}
      </ul>
    </main>
  );
}
