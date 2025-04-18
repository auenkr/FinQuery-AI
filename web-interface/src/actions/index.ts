"use server";

import { GetTableSchemaQuery, GetTablesQuery } from "@/db/sql/queries";
import { TableSchemaType } from "@/store/schemaStore";
import { createHash } from "node:crypto";
import cacheClient from "@/db/valkey";
import { CACHE_EXPIRE_TIME } from "@/config/index";
import { executeSqlQuery } from "@/utils";

export async function executeSqlCmd(query: string) {
  const key = createHash('sha256').update(query).digest('hex');
  const start: number = Date.now();
  const data = await cacheClient.get(key);
  if (data) {
    console.log("Time Taken to execute Query", Date.now() - start, "ms");
    return data;
  }
  try {
    const data = await executeSqlQuery(query) as unknown;
    const result = JSON.stringify(data);
    await cacheClient.set(key, result, "EX", CACHE_EXPIRE_TIME);
    console.log("Time Taken to execute Query", Date.now() - start, "ms");
    return result;
  } catch (error) {
    console.log("Error while sql query", error);
    return JSON.stringify({ type: "error", msg: (error as Error).message, error });
  };
}

export async function getDatabaseSchema() {
  const getTables = JSON.parse(await executeSqlCmd(GetTablesQuery()));
  if (!getTables) return;

  const rows = getTables.rows;

  const tableSchema: TableSchemaType[] = []

  // Concurrently sending the result
  const batchReq: unknown[] = []
  rows.map(async (row: never) => {
    const x = executeSqlCmd(GetTableSchemaQuery(row["table_name"])).then((data) => {
      const result = JSON.parse(data);
      const formatData = {
        name: row["table_name"],
        fields: result.fields,
        rows: result.rows,
      }
      tableSchema.push(formatData);
    });
    batchReq.push(x);
  })

  await Promise.all(batchReq);

  return tableSchema;
}

