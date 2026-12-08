import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

/** MONGODB_URI가 없으면 null (클릭 수 집계만 비활성화되고 페이지는 정상 동작) */
export function getClient(): Promise<MongoClient> | null {
  if (!uri) return null;
  // 개발 모드 HMR에서 연결이 중복 생성되지 않도록 global에 캐시
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  return global._mongoClientPromise;
}
