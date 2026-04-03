# TrueAcre: Database Specification & Data Orchestration

This document provides a granular technical reference for the TrueAcre data registry. It defines the RELATIONAL models, SPATIAL extensions, and JSON schemas utilized for high-fidelity farmland coordination.

---

## 🏛️ 1. Infrastructure Overview
*   **Engine**: PostgreSQL 16+ 
*   **Spatial Extensions**: **PostGIS** (Enabled for parcel boundary polygons and proximity lookups).
*   **Abstraction**: Prisma ORM (Type-safe client generation).
*   **Hosting**: Neon.tech (Supports branch-level database snapshotting for parallel testing).

---

## 📊 2. Core Relational Models

### 👤 Identity & Trust Layer
| Table | Description | Key Fields |
| :--- | :--- | :--- |
| **`User`** | Unified profile for Buyers, Sellers, and Agents. | `email`, `role`, `trustScore`, `phone`, `whatsapp`. |
| **`Account`** | NextAuth social provider links (Google). | `provider`, `providerAccountId`, `id_token`. |
| **`KYCProfile`** | High-friction document verification data. | `docType`, `documentUrl`, `status` (PENDING/APPROVED). |
| **`Agency`** | Institutional branding for brokerage firms. | `slug`, `reraNumber`, `verified`. |

### 🌾 The Farmland Registry (GIS)
| Table | Description | Key Fields |
| :--- | :--- | :--- |
| **`Property`** | The central land asset. | `price`, `acreage`, `soilType`, `centerLat`, `centerLng`. |
| **`Location`** | Geographic hierarchy (District > Mandal > Village). | `name`, `type`, `avgPricePerAcre`. |
| **`PropertyMedia`** | Multimedia assets (Images, Drone Vids, Passbooks). | `type` (IMAGE/PATTADAR_PASSBOOK), `url`. |

### 🤝 Engagement & CRM (Leads)
| Table | Description | Key Fields |
| :--- | :--- | :--- |
| **`Lead`** | Connects buyers to properties/agents. | `status` (SITE_VISIT_SCHEDULED), `budget`, `visitDate`. |
| **`Message`** | Parallel chat history between buyer and seller. | `content`, `isRead`, `sentAt`. |
| **`SavedProperty`** | User-specific wishlists. | `userId`, `propertyId`, `savedAt`. |

---

## 🧬 3. Platform Enums [Sovereignty Mandates]
The platform enforces strict state management via PostgreSQL ENUMs:

*   **`Role`**: `SUPER_ADMIN \| VERIFIER \| AGENT \| SELLER \| BUYER`
*   **`SoilType`**: `RED \| BLACK_COTTON \| ALLUVIAL \| CLAY \| SANDY`
*   **`TitleStatus`**: `CLEAR \| JOINT \| UNDER_LITIGATION \| PATTADAR`
*   **`ListingStatus`**: `DRAFT \| REVIEW \| ACTIVE \| SOLD \| EXPIRED`

---

## 📦 4. JSON Payload Schemas

### A. Lead Creation (`POST /api/leads`)
This JSON is used by the `LeadCenter` component to initiate an inquiry.
```json
{
  "propertyId": "clp_12345",
  "message": "Interested in 5 acres for pomegranate plantation.",
  "visitDate": "2024-05-20T10:00:00Z",
  "budget": "₹80,00,000",
  "source": "property_detail"
}
```

### B. User Activity Metadata (`UserActivity.metadata`)
Used for tracking advanced user interactions in the GIS engine.
```json
{
  "event": "polygon_drawn",
  "metadata": {
    "bounds": [[17.3, 78.1], [17.4, 78.2]],
    "zoomLevel": 12,
    "resultCount": 14
  }
}
```

### C. Property Hydration (`GET /api/properties/[id]`)
Final response object including relational statistics.
```json
{
  "id": "abc-123",
  "title": "Prime Red Soil Farm",
  "price": 5500000,
  "acreage": 4.5,
  "pricePerAcre": 1222222,
  "location": {
    "name": "Vikarabad",
    "avgPricePerAcre": 1150000
  },
  "trustIndicators": {
    "legalScore": 92,
    "verificationStatus": "APPROVED"
  }
}
```

---

## 🗺️ 5. Spatial Data Strategy
TrueAcre stores geography in two formats for balanced performance:
1.  **Coordinate Pairs (`Float`)**: `centerLat` and `centerLng` are used for rapid clustering on the main Search Map.
2.  **PostGIS Polygons (`geometry`)**: The `boundary` field stores the actual plot perimeter (Unsupported by standard Prisma, handled via raw SQL migrations) to enable "Search by Drawing."

---

## 🛡️ 6. Security & RBAC Policies
*   **Row-Level Read**: All `ACTIVE` properties are public.
*   **Row-Level Write**: Only the `ownerId` or `SUPER_ADMIN` can modify a Property once created.
*   **KYC Isolation**: `KYCProfile` records are NEVER public; only accessible by the specific `User` and `VERIFIER` roles.

---
**TrueAcre Technical Specification v1.0**
