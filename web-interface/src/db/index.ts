import { Client } from "pg"
import { DATABASE_URL } from "../config";

const dbClientSingleton = () => {
  const client = new Client({
    connectionString: DATABASE_URL
  });

  client.connect().then(() => {
    console.log("Connected to PostgreSQL database");
  })
  return client;
};

declare const globalThis: {
  dbGlobal: ReturnType<typeof dbClientSingleton>;
} & typeof global;

const dbClient = globalThis.dbGlobal ?? dbClientSingleton();

export default dbClient;

if (process.env.NODE_ENV !== 'production') globalThis.dbGlobal = dbClient;