import { createHash } from "node:crypto";
import dbClient from "../db";
import cacheClient from "../db/valkey";
import { CACHE_EXPIRE_TIME } from "../config";

export async function executeSqlQuery(sqlQuery: string) {
  try {
    const key = createHash("sha256").update(sqlQuery).digest("hex");
    const cacheResult = await cacheClient.get(key);
    if (cacheResult) {
      return JSON.parse(cacheResult);
    }
    const result = await dbClient.query(sqlQuery);
    await cacheClient.set(key, JSON.stringify(result), "EX", CACHE_EXPIRE_TIME);
    return result;
  } catch (error: any) {
    throw new Error(`Error executing SQL query: ${error.message}`);
  }
}

