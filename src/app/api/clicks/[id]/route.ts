import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!profile.links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return NextResponse.json(
      { error: "MONGODB_URI가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  try {
    const client = await getMongoClient(uri);
    await client
      .db("linktree")
      .collection<ClickDoc>("clicks")
      .updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
