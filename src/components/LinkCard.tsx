"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  // 집계에 실패해도 링크 이동은 막지 않습니다.
  function recordClick() {
    navigator.sendBeacon(`/api/clicks/${id}`);
  }

  return (
    <a
      href={url}
      target="_blank"
      onClick={recordClick}
      onAuxClick={(event) => event.button === 1 && recordClick()}
      rel="noopener noreferrer"
      className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-green-900/20 bg-white px-5 py-3 font-medium transition-colors hover:border-green-700 hover:bg-lime-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 dark:border-green-100/20 dark:bg-green-900/40 dark:hover:border-lime-300 dark:hover:bg-green-900 dark:focus-visible:outline-lime-300"
    >
      <span className="min-w-0 break-words">{title}</span>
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
