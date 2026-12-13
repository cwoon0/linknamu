import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import MusicCard from "@/components/MusicCard";
import { links, music, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-14 sm:px-8">
      <ThemeToggle />
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <MusicCard title={music.title} artist={music.artist} url={music.url} />
      <hr className="my-10 border-0 border-t border-slate-900/5 dark:border-white/10" />
      <LinkList links={links} />
    </main>
  );
}
