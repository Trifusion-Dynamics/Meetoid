import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.warn("⚠️ DATABASE_URL is missing in .env");
}

const pool = new Pool({
  connectionString: databaseUrl,
});

export const db = drizzle(pool);
