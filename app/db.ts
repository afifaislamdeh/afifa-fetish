import { MongoClient } from 'mongodb';

let connection: Promise<MongoClient> | undefined;

export type Story = {
  story: string;
  name?: string;
  contact?: string;
  createdAt: Date;
  public?: boolean; // the sender was told it may be published
  published?: boolean; // on the website until the researcher hides it
  reply?: string;
};

// MONGODB_URI is set in .env.local on your machine and in the host's environment; never commit it
export async function stories() {
  // a failed client stays closed for good, so forget it and let the next request connect afresh
  connection ??= new MongoClient(process.env.MONGODB_URI!, { serverSelectionTimeoutMS: 5000 })
    .connect()
    .catch((error) => {
      connection = undefined;
      throw error;
    });
  return (await connection).db('afifa_fetish').collection<Story>('stories');
}
