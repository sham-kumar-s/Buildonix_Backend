/**
 * Seed Script: Create Admin User
 * 
 * Usage:
 *   npx tsx scripts/seed-admin.ts
 * 
 * This creates a test admin user in the database.
 * You can then use this user to login and get JWT tokens for testing.
 */

import { connectDB } from "../src/config/db";
import { User } from "../src/modules/auth/auth.model";
import { env } from "../src/config/env";

const ADMIN_CREDENTIALS = {
  name: "Admin User",
  email: "admin@buildonix.com",
  password: "Admin@123", // Change this to something secure
  role: "admin" as const,
};

async function seedAdmin() {
  console.log("🌱 Starting seed script...");
  console.log(`📦 Environment: ${env.NODE_ENV}`);
  console.log(`🗄️  Database: ${env.MONGODB_URI}`);

  try {
    // Connect to database
    await connectDB();
    console.log("✅ Connected to database");

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: ADMIN_CREDENTIALS.email });
    if (existingAdmin) {
      console.log(`⚠️  Admin user already exists: ${ADMIN_CREDENTIALS.email}`);
      console.log("To update password, delete the user and run this script again.");
      process.exit(0);
    }

    // Create admin user
    const adminUser = await User.create({
      name: ADMIN_CREDENTIALS.name,
      email: ADMIN_CREDENTIALS.email,
      password: ADMIN_CREDENTIALS.password,
      role: ADMIN_CREDENTIALS.role,
      isActive: true,
    });

    console.log("\n✅ Admin user created successfully!");
    console.log("\n📋 Admin Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`📧 Email:    ${ADMIN_CREDENTIALS.email}`);
    console.log(`🔐 Password: ${ADMIN_CREDENTIALS.password}`);
    console.log(`👤 Role:     ${ADMIN_CREDENTIALS.role}`);
    console.log(`🆔 ID:       ${adminUser._id}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    console.log("\n🧪 Next Steps:");
    console.log("1. Start the backend: npm run dev");
    console.log("2. Login to get JWT token:");
    console.log(`   curl -X POST http://localhost:5000/api/v1/auth/login \\`);
    console.log(`     -H "Content-Type: application/json" \\`);
    console.log(`     -d '{"email":"${ADMIN_CREDENTIALS.email}","password":"${ADMIN_CREDENTIALS.password}"}'`);
    console.log("3. Use the returned accessToken for admin API requests");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error during seed:", error);
    process.exit(1);
  }
}

// Run seed
seedAdmin();
