# Deployment Guide

## Prerequisites

- Node.js 20+
- PostgreSQL database (e.g. Neon, Supabase, Railway)
- Vercel account
- Google Cloud project (OAuth + Maps API)

---

## Environment Variables Checklist

Copy `.env.example` to `.env.local` and fill in each value:

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | ✅ | Random secret (run `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | ✅ | Full URL of your deployment (e.g. `https://trueacre.in`) |
| `GOOGLE_CLIENT_ID` | ⚠️ | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | ⚠️ | Google OAuth client secret |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | ⚠️ | Google Maps JavaScript API key |
| `NEXT_PUBLIC_POSTHOG_KEY` | ➖ | PostHog analytics key |
| `NEXT_PUBLIC_POSTHOG_HOST` | ➖ | PostHog host (defaults to `https://app.posthog.com`) |

---

## Pre-deployment Validation

```bash
# 1. Validate environment variables
npm run validate:env

# 2. Generate Prisma client
npm run db:generate

# 3. Run linter
npm run lint

# 4. Run TypeScript type check
npm run type-check

# 5. Run tests
npm test -- --passWithNoTests

# 6. Build locally to catch any build errors
npm run build
```

---

## Database Setup

### First-time setup

```bash
# Push schema to database
npm run db:push

# Seed with initial data (optional)
npm run db:seed
```

### Subsequent deployments

```bash
# Apply pending migrations
npm run db:migrate
```

---

## Vercel Deployment

### One-time setup

1. Connect repository to Vercel.
2. Set all required environment variables in the Vercel dashboard under **Settings → Environment Variables**.
3. Set the **Build Command** to `npm run build` (or leave as default).
4. Set the **Node.js Version** to `20.x`.

### Deploy

Push to the `main` branch. Vercel will automatically build and deploy.

---

## Troubleshooting

### Build fails with "Missing environment variable"

Ensure all variables in the **Required** column above are set in Vercel's environment variables. The `DATABASE_URL` and `NEXTAUTH_SECRET` are the most commonly missed.

### Prisma client not found

Run `npm run db:generate` locally and commit the generated types, or ensure `prisma generate` runs as part of the build. The `prebuild` script in `package.json` handles this automatically.

### Google OAuth redirect errors

Make sure `NEXTAUTH_URL` exactly matches the canonical URL of your deployment, including protocol and no trailing slash.

### 500 errors on API routes

Check Vercel Function logs in the dashboard. Most errors are caused by database connectivity issues or missing environment variables at runtime.
