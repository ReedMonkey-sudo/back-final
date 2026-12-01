import logger from "@/config/logger";
import { clearDatabase } from "./sections/clear";
import { seedAdmin } from "./sections/admin";

const seed = async () => {
  try {
    logger.info("🌱 Starting database seeding...");
    await clearDatabase();
    await seedAdmin();
    logger.info("✨ Database seeding completed successfully! ✨");
    return { success: true, message: "Database successfully cleared and seeded." };
  } catch (error: any) {
    logger.error("❌ Seeding failed with error: %s", error.message || error);
    if (error.detail) logger.error("🔍 Postgres Detail: %s", error.detail);
    if (error.hint) logger.error("🔍 Postgres Hint: %s", error.hint);
    throw error;
  }
};

if (typeof require !== "undefined" && require.main === module) {
  seed().then(() => {
    logger.info("Seeding script terminated successfully");
    process.exit(0);
  }).catch((error) => {
    logger.error("CLI Seeding failed: %s", error);
    process.exit(1);
  });
} else if (typeof (globalThis as any).Bun !== "undefined" && (import.meta as any).main) {
  seed().then(() => {
    logger.info("Seeding script terminated successfully");
    process.exit(0);
  }).catch((error) => {
    logger.error("CLI Seeding failed: %s", error);
    process.exit(1);
  });
}

export default seed;
