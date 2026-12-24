import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClicksCollection } from "@/lib/clicks";

/** 링크의 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다. */
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!profile.links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    const clicks = await getClicksCollection();
    const doc = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ count: doc?.count ?? 0 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
