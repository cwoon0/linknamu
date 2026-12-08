import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="flex min-h-screen items-start justify-center px-4 py-8 sm:items-center">
      <div className="relative w-full max-w-md rounded-3xl border-2 border-neutral-800 px-6 pb-10 pt-16 dark:border-neutral-300">
        <ThemeToggle />
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
        <LinkList links={profile.links} initialCounts={counts} />
      </div>
    </main>
  );
}
