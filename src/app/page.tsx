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
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 py-12">
      <ThemeToggle />
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <MusicCard title={music.title} artist={music.artist} url={music.url} />
      <hr className="my-8 border-slate-200 dark:border-slate-800" />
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
