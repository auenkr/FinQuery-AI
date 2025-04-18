import dbClient from "@/db";

export async function executeSqlQuery(sqlQuery: string) {
  const res = await dbClient.query(sqlQuery)
  return res;
}


