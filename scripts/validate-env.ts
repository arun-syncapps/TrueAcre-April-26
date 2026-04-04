#!/usr/bin/env tsx
/**
 * Validates required environment variables before a build or deployment.
 * Run via: npm run validate:env
 */

const REQUIRED = [
  "DATABASE_URL",
  "NEXTAUTH_SECRET",
];

const OPTIONAL_WITH_WARNINGS = [
  "NEXTAUTH_URL",
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
  "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY",
];

let hasErrors = false;

console.log("🔍 Validating environment variables...\n");

for (const name of REQUIRED) {
  if (!process.env[name]) {
    console.error(`❌ MISSING (required): ${name}`);
    hasErrors = true;
  } else {
    console.log(`✅ ${name}`);
  }
}

for (const name of OPTIONAL_WITH_WARNINGS) {
  if (!process.env[name]) {
    console.warn(`⚠️  MISSING (optional): ${name}`);
  } else {
    console.log(`✅ ${name}`);
  }
}

if (hasErrors) {
  console.error(
    "\n❌ Environment validation failed. Set the missing variables and retry.\n" +
      "   See .env.example for a full list of required variables."
  );
  process.exit(1);
} else {
  console.log("\n✅ All required environment variables are present.");
}
