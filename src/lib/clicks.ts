import type { Collection } from "mongodb";
import { getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI가 설정되지 않았습니다.");

  const client = await getMongoClient(uri);
  return client.db("linktree").collection<ClickDoc>("clicks");
}
