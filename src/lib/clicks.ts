import { getClient } from "./mongodb";

const DB_NAME = process.env.MONGODB_DB ?? "linknamu";

type ClickDoc = { _id: string; count: number };

async function collection() {
  const client = await getClient();
  if (!client) return null;
  return client.db(DB_NAME).collection<ClickDoc>("clicks");
}

export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const col = await collection();
    if (!col) return {};
    const docs = await col.find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (e) {
    console.error("클릭 수 조회 실패:", e);
    return {};
  }
}

export async function incrementClick(linkId: string): Promise<number | null> {
  const col = await collection();
  if (!col) return null;
  const doc = await col.findOneAndUpdate(
    { _id: linkId },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? null;
}
