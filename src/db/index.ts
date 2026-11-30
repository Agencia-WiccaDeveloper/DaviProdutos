import "server-only";

import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  daviprodutosPool?: mysql.Pool;
};

export const pool =
  globalForDb.daviprodutosPool ??
  mysql.createPool({
    uri: process.env.DATABASE_URL,
    connectionLimit: 10,
    ssl: process.env.DATABASE_URL?.includes("ssl-mode=REQUIRED")
      ? { rejectUnauthorized: false }
      : false,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.daviprodutosPool = pool;
}

export const db = drizzle(pool, {
  schema,
  mode: "default",
});

