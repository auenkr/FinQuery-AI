import { drizzle } from "drizzle-orm/node-postgres";
import { DATABASE_URL } from "../config";

export const db = drizzle({
  connection: DATABASE_URL,
  casing: "snake_case"
})