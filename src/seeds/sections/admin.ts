import db from "@/config/db/index";
import logger from "@/config/logger";
import { hashPassword } from "@/utils/hashPassword";
import { admin } from "@/config/db/schema";

export async function seedAdmin(): Promise<void> {
    // 1. Seed Admin
    logger.info("🔑 Seeding admin...");
    const hashedAdminPassword = await hashPassword("admin@123");
    const adminResult = await db.insert(admin).values({
      email: "admin@gmail.com",
      password: hashedAdminPassword,
      info: { role: "superadmin" },
    }).returning({ id: admin.id });

    const adminId = adminResult[0]?.id;
    logger.info(`✅ Admin seeded (ID: ${adminId})`);

}
