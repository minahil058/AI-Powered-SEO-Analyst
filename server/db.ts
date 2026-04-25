import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.log("No DATABASE_URL found. Database storage will be disabled.");
}

export const pool = process.env.DATABASE_URL 
  ? new Pool({ 
      connectionString: process.env.DATABASE_URL,
      // Add a connection timeout to fail fast if the DB is down
      connectionTimeoutMillis: 2000,
    }) 
  : null;

// Add error listener to the pool to prevent it from crashing the process
if (pool) {
  pool.on("error", (err) => {
    console.error("Database pool error (safe to ignore if using memory storage):", err.message);
  });
}

export const db = pool ? drizzle(pool, { schema }) : null;

