"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 조회와 클릭 응답의 도착 순서가 바뀌어도 숫자가 줄어들지 않게 큰 값을 남깁니다.
function mergeCounts(current: Counts, incoming: Counts): Counts {
  const merged = { ...current };
  for (const [id, count] of Object.entries(incoming)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        const response = await fetch("/api/clicks", {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const incoming: Counts = await response.json();
        setCounts((current) => mergeCounts(current, incoming));
      } catch {
        // 불러오지 못하면 0회로 둡니다. 링크 이동에는 영향이 없습니다.
      }
    }

    loadCounts();
    return () => controller.abort();
  }, []);

  // 집계에 실패해도 링크 이동은 막지 않습니다.
  async function recordClick(id: string) {
    try {
      // keepalive: 페이지를 벗어나도 요청이 끝까지 전송됩니다.
      const response = await fetch(`/api/clicks/${encodeURIComponent(id)}`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) return;
      const { count }: { count: number } = await response.json();
      setCounts((current) => mergeCounts(current, { [id]: count }));
    } catch {
      // 저장되지 않은 클릭은 화면에도 반영하지 않습니다.
    }
  }

  return (
    <ul className="space-y-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onRecordClick={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
