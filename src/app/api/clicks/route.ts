import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClicksCollection } from "@/lib/clicks";

// 빌드 시점 값으로 고정되지 않도록 요청마다 DB를 조회합니다.
export const dynamic = "force-dynamic";

/** 모든 링크의 클릭 수를 { [링크 id]: 횟수 } 형태로 돌려줍니다. */
export async function GET() {
  try {
    const clicks = await getClicksCollection();
    const ids = profile.links.map((link) => link.id);
    const docs = await clicks.find({ _id: { $in: ids } }).toArray();

    const counts: Record<string, number> = Object.fromEntries(
      ids.map((id) => [id, 0]),
    );
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json(counts, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}
