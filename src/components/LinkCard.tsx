"use client";

import type { LinkItem } from "@/data/profile";

type Props = Pick<LinkItem, "title" | "url"> & {
  count: number;
  onRecordClick: () => void;
};

export default function LinkCard({ title, url, count, onRecordClick }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      onClick={onRecordClick}
      onAuxClick={(event) => event.button === 1 && onRecordClick()}
      rel="noopener noreferrer"
      className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-green-900/20 bg-white px-5 py-3 font-medium transition-colors hover:border-green-700 hover:bg-lime-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 dark:border-green-100/20 dark:bg-green-900/40 dark:hover:border-lime-300 dark:hover:bg-green-900 dark:focus-visible:outline-lime-300"
    >
      <span className="min-w-0 flex-1 break-words">{title}</span>
      <span className="shrink-0 text-xs font-normal tabular-nums text-green-900/75 dark:text-green-100/75">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
      <svg
        viewBox="0 0 20 20"
        className="h-4 w-4 shrink-0 fill-none stroke-current opacity-60"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 14 14 6M7 6h7v7" />
      </svg>
      <span className="sr-only">(새 탭에서 열림)</span>
    </a>
  );
}
