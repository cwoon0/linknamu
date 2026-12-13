import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { clicksCollection } from "@/lib/mongodb";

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
