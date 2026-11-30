import "server-only";

import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  daviprodutosPool?: mysql.Pool;
};

function criarPool(): mysql.Pool {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    throw new Error("DATABASE_URL não definida");
  }

  const url = new URL(dbUrl);
  const ssl = url.searchParams.get("ssl-mode") === "REQUIRED"
    ? { rejectUnauthorized: false }
    : undefined;

  return mysql.createPool({
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: url.username,
    password: url.password,
    database: url.pathname.replace(/^\//, ""),
    connectionLimit: 10,
    ssl,
  });
}

export const pool =
  globalForDb.daviprodutosPool ?? criarPool();

if (process.env.NODE_ENV !== "production") {
  globalForDb.daviprodutosPool = pool;
}

export const db = drizzle(pool, {
  schema,
  mode: "default",
});

