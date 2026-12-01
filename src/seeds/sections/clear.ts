import { sql } from "drizzle-orm";
import db from "@/config/db/index";
import logger from "@/config/logger";

export async function clearDatabase() {
  logger.info("🗑️ Checking database tables to clean...");

  const tablesToTruncate = ["admins"];

  try {
    const existingTablesRes = await db.execute(sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);

    const existingTables = new Set(existingTablesRes.rows.map((row: any) => row.table_name));
    const tablesFound = tablesToTruncate.filter(t => existingTables.has(t));

    if (tablesFound.length > 0) {
      const quotedTables = tablesFound.map(t => `"${t}"`).join(", ");
      await db.execute(sql.raw(`TRUNCATE TABLE ${quotedTables} RESTART IDENTITY CASCADE;`));
      logger.info(`✅ Cleared existing tables: ${tablesFound.join(", ")}`);
    } else {
      logger.info("ℹ️ No tables found to clear.");
    }
  } catch (err: any) {
    logger.error("❌ Failed to clean database tables: %s", err);
    throw err;
  }
}
