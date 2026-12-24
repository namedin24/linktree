import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = Pick<Profile, "name" | "bio" | "image">;

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative h-32 w-32 overflow-hidden rounded-full bg-lime-200 dark:bg-lime-900 sm:h-36 sm:w-36">
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            fill
            sizes="144px"
            className="object-cover"
            priority
            // 외부 SVG는 Next.js 이미지 최적화 대상이 아니므로 원본을 그대로 씁니다.
            unoptimized={image.startsWith("http")}
          />
        ) : (
          <Sprout />
        )}
      </div>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-green-900/75 dark:text-green-100/75">{bio}</p>
    </header>
  );
}

function Sprout() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <path
        d="M50 84V48"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-green-800 dark:stroke-lime-300"
      />
      <path
        d="M50 54C28 55 20 43 20 29c18-1 30 7 30 25Z"
        className="fill-green-700 dark:fill-lime-400"
      />
      <path
        d="M50 48c0-17 11-26 30-25 0 16-10 26-30 25Z"
        className="fill-green-600 dark:fill-lime-300"
      />
      <path
        d="M0 100V88c30-9 70-9 100 0v12Z"
        className="fill-green-900 dark:fill-green-700"
      />
    </svg>
  );
}
