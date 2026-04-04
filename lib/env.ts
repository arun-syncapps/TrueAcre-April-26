/**
 * Environment variable validation and typed access.
 * Validates required variables at module load time so missing config
 * is caught immediately rather than at runtime.
 */

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}\n` +
        `Please add it to your .env.local file or deployment environment.\n` +
        `See .env.example for reference.`
    );
  }
  return value;
}

function optionalEnv(name: string, defaultValue = ""): string {
  return process.env[name] ?? defaultValue;
}

/**
 * Validated, typed environment variables.
 * Only use this object to access env vars so that missing values
 * are caught at startup with a helpful error message.
 */
export const env = {
  // Database
  DATABASE_URL: requireEnv("DATABASE_URL"),

  // NextAuth
  NEXTAUTH_SECRET: requireEnv("NEXTAUTH_SECRET"),
  NEXTAUTH_URL: optionalEnv("NEXTAUTH_URL", "http://localhost:3000"),

  // Google OAuth
  GOOGLE_CLIENT_ID: optionalEnv("GOOGLE_CLIENT_ID"),
  GOOGLE_CLIENT_SECRET: optionalEnv("GOOGLE_CLIENT_SECRET"),

  // Google Maps (public, safe to expose to the browser)
  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: optionalEnv("NEXT_PUBLIC_GOOGLE_MAPS_API_KEY"),

  // PostHog analytics (public, safe to expose to the browser)
  NEXT_PUBLIC_POSTHOG_KEY: optionalEnv("NEXT_PUBLIC_POSTHOG_KEY"),
  NEXT_PUBLIC_POSTHOG_HOST: optionalEnv(
    "NEXT_PUBLIC_POSTHOG_HOST",
    "https://app.posthog.com"
  ),

  // App
  NODE_ENV: optionalEnv("NODE_ENV", "development"),
  isProduction: process.env.NODE_ENV === "production",
  isDevelopment: process.env.NODE_ENV === "development",
} as const;
