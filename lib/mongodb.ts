import { MongoClient, type Db } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export default async function dbConnect(): Promise<Db> {
  if (!globalThis._mongoClientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("Please define the MONGODB_URI environment variable");

    globalThis._mongoClientPromise = new MongoClient(uri).connect().catch((error) => {
      globalThis._mongoClientPromise = undefined;
      throw error;
    });
  }

  return (await globalThis._mongoClientPromise).db();
}
