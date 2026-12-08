import { NextResponse } from "next/server";
import { incrementClick } from "@/lib/clicks";
import { profile } from "@/data/profile";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const linkId = body?.linkId;

  // 등록된 링크 id만 허용 (임의 문서 생성 방지)
  if (typeof linkId !== "string" || !profile.links.some((l) => l.id === linkId)) {
    return NextResponse.json({ error: "invalid linkId" }, { status: 400 });
  }

  try {
    const count = await incrementClick(linkId);
    return NextResponse.json({ count });
  } catch (e) {
    console.error("클릭 수 기록 실패:", e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
