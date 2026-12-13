import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { clicksCollection, getClickCounts } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// 모든 링크의 클릭 수를 한 번에 반환
export async function GET() {
  return NextResponse.json({ counts: await getClickCounts() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const id = body?.id;

  // 등록된 링크 id만 허용
  if (typeof id !== "string" || !links.some((l) => l.id === id)) {
    return NextResponse.json({ error: "invalid id" }, { status: 400 });
  }

  try {
    const col = await clicksCollection();
    const res = await col.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: res?.count ?? 1 });
  } catch {
    return NextResponse.json({ error: "db unavailable" }, { status: 503 });
  }
}
