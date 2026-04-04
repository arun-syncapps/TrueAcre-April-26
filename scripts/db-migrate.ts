#!/usr/bin/env tsx
/**
 * Helper script for running Prisma database migrations.
 * Run via: npm run db:migrate
 *
 * Wraps `prisma migrate deploy` with friendly error messages and basic
 * validation so it can be called from CI/CD pipelines safely.
 */

import { execSync } from "child_process";

function run(command: string): void {
  console.log(`> ${command}`);
  execSync(command, { stdio: "inherit" });
}

async function main(): Promise<void> {
  console.log("🗄️  Running database migrations...\n");

  if (!process.env.DATABASE_URL) {
    console.error("❌ DATABASE_URL environment variable is not set.");
    process.exit(1);
  }

  try {
    run("npx prisma migrate deploy");
    console.log("\n✅ Migrations applied successfully.");
  } catch (error) {
    console.error("\n❌ Migration failed:", error instanceof Error ? error.message : error);
    console.error("   Check your DATABASE_URL and ensure the database is reachable.");
    process.exit(1);
  }
}

main();
