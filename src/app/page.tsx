import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex min-h-dvh justify-center sm:items-center sm:p-8">
      <main className="relative w-full max-w-md px-6 pb-12 pt-20 sm:rounded-[2rem] sm:border sm:border-green-900/20 sm:bg-lime-50 sm:px-12 sm:pb-16 sm:dark:border-green-100/20 sm:dark:bg-green-950">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          image={profile.image}
        />
        <nav aria-label="링크 목록" className="mt-10">
          <ul className="space-y-4">
            {profile.links.map((link) => (
              <li key={link.id}>
                <LinkCard {...link} />
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </div>
  );
}
