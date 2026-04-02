# TrueAcre: Institutional Technical Manifesto

This document serves as the primary technical specification and knowledge entry point for the **TrueAcre Farmland Marketplace**. It is designed for engineers seeking to maintain, scale, or audit the platform's sovereign intelligence layer.

---

## 🏛️ 1. Core Philosophy [Infrastructure as Sovereignty]
TrueAcre is not just a listing site; it is a **Geospatial Asset Registry**. The architecture prioritizes data absolute-integrity, institutional-grade verification, and high-fidelity persistence of agricultural assets.

---

## 🛠️ 2. The Multi-Layer Tech Stack

| Tier | Technology | Rationale |
| :--- | :--- | :--- |
| **System Framework** | **Next.js 14 (App Router)** | Leverages React Server Components (RSC) for extreme SEO performance and secure database hydration. |
| **Styling Engine** | **TailwindCSS + Lucide** | Provides a premium, high-contrast design system with atomic utility classes for rapid iteration. |
| **Persistence (ORM)** | **Prisma** | Provides a type-safe, auto-generated client that maps directly to our PostgreSQL domain models. |
| **Database (RDMS)** | **PostgreSQL (PostGIS)** | Industrial-scale relational data with spatial extensions for coordinate-based land mapping. |
| **Identity & Access** | **NextAuth.js** | Securely manages social (Google) and credential-based auth with Role-Based Access Control (RBAC). |
| **Analytics Agent** | **PostHog** | Deep-event tracking of user behavior (GIS clicks, investment lead drop-offs). |

---

## 🌐 3. Frontend Architecture [High-Fidelity UI]

The frontend is built on a **Modular Component Architecture**:

### 🗺️ GIS & Mapping System
*   **Engine**: `react-google-maps/api`. 
*   **Fail-Safe**: Implements a "Dual-Satellite" strategy. If the Google JS API fails, the platform falls back to a secure Iframe-based Satellite View for uninterrupted terrain auditing.
*   **Markers**: High-contrast tracking markers colored by **Listing Status** (Deep Emerald for Verified, Amber for Pending).

### 📋 State Management & Forms
*   **Property Wizard**: A 4-step stateful machine that manages the data lifecycle from "Basic Details" to "KYC Document Upload" before persisting to the `/api/properties` engine.
*   **Optimistic UI**: Search filters provide instant visual feedback via URL state to ensure deep-linking compatibility.

---

## ⚙️ 4. Backend Orchestration [The API Engine]

The backend consists of **Atomic Serverless Functions** (API Routes):

1.  **`/api/register`**: Handles multi-role onboarding (Buyer vs. Agent) and initiates the trust-scoring process.
2.  **`/api/properties`**: Manages the CRUD lifecycle of assets, including complex spatial coordinate mapping.
3.  **`/api/leads`**: The CRM engine that matches buyers with sellers and schedules physical site visits.
4.  **`/api/auth/nextauth`**: Secure session orchestration with extended session tokens (including `user.id` and `user.role`).

---

## 💾 5. Database Schema [The Data Registry]

The schema is defined in `prisma/schema.prisma`:

*   **User**: Stores identity, roles (`ADMIN`, `AGENT`, `BUYER`), and trust status.
*   **Property**: The central asset model including pricing, soil data, water sources, and GIS coordinates.
*   **Location**: Normalizes mandals, districts, and villages to enable high-speed regional search.
*   **Lead**: Connects Buyers to Properties with site-visit scheduling logic.

---

## 🤖 6. AI-Ops & DevOps Environment

TrueAcre utilizes a **Parallel Agentic Pipeline**:

*   **Atomic Parallel Hosting**: Every Git branch (e.g., `feature/soil-analytics`) triggers a unique, immutable Vercel URL.
*   **Autonomous Audit Agent**: A Node.js script executing in GitHub Actions (`audit_agent.js`) that scrapes every deployment preview to enforce "Trust Score" mandates before allowing a merge to `main`.

---

## 🚀 7. Operational Checklist for Developers

1.  **Local Dev**: Start with `npm run dev -- -p 3009`.
2.  **Sync DB**: Run `npx prisma db push` to align your local Postgres with the master registry.
3.  **Seed Data**: Use `node scripts/seed.js` to hydrate the local UI with institutional-grade dummy assets for testing.
4.  **Build Check**: Run `npm run build` to verify that all React entities are correctly escaped for production hosting.

---
**TrueAcre Technical Document v1.0**
