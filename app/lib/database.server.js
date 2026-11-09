import { neon } from "@neondatabase/serverless";

let sql;

export function getSql() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("V prostředí není nastavená proměnná DATABASE_URL.");
  }

  sql ??= neon(connectionString);
  return sql;
}
