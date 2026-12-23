import { MongoClient } from "mongodb";

// 개발 중 핫 리로드나 서버리스 재사용 시 연결이 늘어나지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as unknown as {
  mongoClient?: Promise<MongoClient>;
};

export function getMongoClient(uri: string): Promise<MongoClient> {
  if (!globalForMongo.mongoClient) {
    globalForMongo.mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // 실패한 연결을 버려 다음 요청에서 다시 시도합니다.
        globalForMongo.mongoClient = undefined;
        throw error;
      });
  }
  return globalForMongo.mongoClient;
}
