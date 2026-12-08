import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-screen items-start justify-center px-6 py-16 sm:items-center sm:px-8">
      <div className="relative w-full max-w-sm pt-10">
        <ThemeToggle />
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
        <LinkList links={profile.links} />
      </div>
    </main>
  );
}
