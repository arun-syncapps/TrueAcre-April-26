# TrueAcre: Premium Farmland Marketplace 🚜🌾

TrueAcre is a world-class agricultural real estate engine designed for high-trust transactions and verifiable land ownership. It combines advanced geospatial mapping (PostGIS), rigorous legal verification workflows, and an investor-grade ROI intelligence engine.

---

## 🌟 Key Features

### 1. **Verified Location Intelligence**
- **GIS Boundary Mapping**: Integrated drawing tools for precise land coordinate capture. 
- **Satellite Hybrid Views**: Detailed terrain analysis to identify water bodies and road access.
- **Manual Geofencing**: Automatic fallback for text-based coordinates when mapping APIs are unavailable.

### 2. **Investor ROI & Analytics**
- **Live 'Invest IQ' Preview**: Real-time property valuation and ROI estimates for prospective buyers.
- **Agronomic Matrix**: Specialized data tracking for soil types (Red, Black, Alluvial), water sources (Borewell, Canal, River), and utility infrastructure.

### 3. **High-Trust Governance**
- **Admin Command Center**: Advanced user moderation and verification center with Trust Scores (0-100%).
- **Identity Shield**: Secure multi-step onboarding with mandatory KYC and legal document checklists.
- **Role-Based Access Control (RBAC)**: Dedicated dashboards for **Buyers, Sellers, Agents,** and **Super Admins**.

### 4. **User Experience Focused**
- **Premium Aesthetics**: Modern, consistent design language across all portals.
- **Search Optimization**: Location-aware discovery with high-yield filtering.
- **Responsive Portals**: Fully functional dashobards for efficient property and portfolio management.

---

## 🛠️ Technical Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS & Lucide React
- **UI Components**: Radix UI (Primitives) & Custom UI Library
- **Authentication**: NextAuth.js
- **Database Backend**: PostgreSQL with PostGIS extension (Prisma ORM)
- **Geospatial**: Google Maps JavaScript API (Drawing, Places, satellite hybrid)
- **Analytics**: PostHog Event Tracking

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL (v15+ Recommended) with PostGIS installed.

### 2. Installation
```bash
git clone https://github.com/your-username/TrueAcre.git
cd TrueAcre
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root directory:
```env
# Google Maps 
NEXT_PUBLIC_GOOGLE_MAP_API_KEY=your_key_here

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/true_acre"

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_here
```

### 4. Running the App
```bash
npx prisma db push
npm run dev
```

---

## 🛡️ License

© 2026 TrueAcre Technologies. All rights reserved. 🚜🌾
