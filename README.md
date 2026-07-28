# FrameWise AI

**AI-powered PC Gaming Performance Analyzer**

FrameWise AI is a web platform that automatically detects a user's PC hardware, predicts expected FPS across thousands of games, analyzes hardware bottlenecks, recommends upgrades based on budget and region, and provides AI-generated optimization advice.

Unlike traditional "Can You Run It?" websites, FrameWise focuses on expected FPS, performance scores, upgrade recommendations, local market pricing, and AI explanations.

---

## Features

### Performance Analysis

- **AI FPS Estimation** — Uses OpenRouter (GPT-4o-mini) to generate realistic FPS predictions across 4 resolutions (720p, 1080p, 1440p, 4K) based on your specific hardware configuration.
- **Rule-based FPS Estimator** — Local performance estimator with 200+ GPU and 60+ CPU benchmark scores for fast, offline-capable estimates.
- **Performance Pipeline Dashboard** — Interactive visualization of min/max FPS across all resolutions with quality setting breakdowns (Ultra/High/Medium/Low), color-coded performance tiers.
- **System Requirements Parser** — Automatically extracts structured minimum and recommended specs from RAWG descriptions or generates them via AI when unavailable.

### Game Database

- **50,000+ Game Catalog** — Integrated with the RAWG API for comprehensive game metadata including covers, screenshots, trailers, ratings, ESRB, platforms, and genres.
- **Advanced Search & Filtering** — Search by name, filter by genre, year, publisher, rating, or minimum FPS. Sort by newest, popularity, or performance.
- **Game Detail Pages** — Hero imagery, ratings, metacritic scores, platform badges, trailers with video carousel, screenshot gallery with lightbox and keyboard navigation.
- **Adult Content Filtering** — Automatically blocks games with adult genres, tags, or ESRB "Adults Only" ratings.

### Hardware Profile Management

- **Manual Hardware Entry** — Extensive predefined lists (100+ CPUs, 70+ GPUs) plus custom entry for CPU, GPU, RAM, storage type/capacity, motherboard, monitor resolution, and OS.
- **Hardware Summary** — Quick overview of detected components with performance metrics.
- **Future: Companion Desktop App** — Planned Windows application for automatic hardware detection and sync.

### Game Pricing Comparison

- **Multi-Store Aggregation** — Compares prices across 9 legitimate stores via CheapShark API: Steam, GOG, Epic Games Store, EA App, Ubisoft Connect, Green Man Gaming, Humble Bundle, Fanatical, Gamesplanet.
- **Best Deal Highlighting** — The cheapest option is prominently displayed with a BEST DEAL badge, larger card, and accent border.
- **Official vs Authorized Reseller** — Stores are grouped into Official and Authorized Reseller sections with appropriate labeling.
- **Region-Localized Pricing** — Prices are fetched based on the user's country for accurate local currency display.
- **Free Game Detection** — Automatically shows "Available for Free" instead of price listings for free-to-play games.
- **No Gray Market Support** — Only official stores and authorized resellers; G2A, CDKeys, Kinguin, Eneba, and other gray-market key sellers are excluded.

### Upgrade Planner

- **Budget-Based Recommendations** — Input your budget, target resolution, and desired FPS to receive specific CPU and GPU upgrade suggestions.
- **Real Market Pricing** — Upgrade recommendations include real-world prices from the hardware pricing database.
- **Bottleneck Analysis** — Identifies which component is limiting your gaming performance.

### AI Assistant

- **AI Chat** — Conversational AI powered by OpenRouter with full hardware context from your profile.
- **Structured Capabilities**:
  - Explain why a game performs poorly on your PC
  - Recommend the best upgrade within a specified budget
  - Compare two GPUs or CPUs in context of your hardware
  - Suggest optimal in-game graphics settings to reach a target FPS
  - Recommend games well-suited to your current hardware
  - Answer hardware-related questions using your PC profile
- **Conversation History** — All AI conversations are persisted for future reference.

### Localization & Currency

- **150+ Country Support** — Users can select their country for region-specific pricing and currency display.
- **50+ Currencies** — Live exchange rate conversion via `CurrencyContext`, auto-detection via IP and browser locale.
- **Multi-language Ready** — Architecture supports future language localization.

### User System

- **Authentication** — Email/password (bcrypt hashed), Google OAuth, and GitHub OAuth via NextAuth v5 with JWT sessions.
- **Role Management** — USER and ADMIN roles with role-based access control.
- **Multi-step Onboarding** — Guided setup for new users to configure hardware profile and region.
- **Search History** — Tracks last 50 game searches per user for quick return access.
- **User Preferences** — Theme, language, preferred resolution, and notification settings.

### Admin Panel

- **Dashboard Overview** — Counts of games, users, benchmarks, and hardware profiles.
- **User Management** — Full CRUD with search, role/status filtering, block/unblock, delete, and user detail panel.
- **Game Management** — Create, edit, and list games with benchmark tracking.
- **Benchmarks Viewer** — Browse all benchmark data with filtering.
- **Hardware Profiles** — View all user hardware configurations.
- **Contact Messages** — Inbox for user contact form submissions with unread indicators.
- **Hardware Pricing** — View and manage hardware market prices.

### Public Pages

- **Landing Page** — Hero section, stats, how-it-works, features grid, call-to-action.
- **Features Overview** — Showcase of all platform capabilities.
- **Pricing Page** — Free vs Pro ($9/mo) plan comparison.
- **Blog** — Coming soon placeholder.
- **Changelog** — Version history and release notes.
- **Privacy Policy & Terms of Service** — Full legal pages.
- **Contact Form** — Validated submission form with admin notification.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **UI Library** | React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Components** | shadcn/ui |
| **Forms** | React Hook Form + Zod |
| **Data Fetching** | TanStack Query |
| **Animation** | Framer Motion |
| **ORM** | Prisma 7 (PostgreSQL) |
| **Auth** | NextAuth v5 (Auth.js) |
| **AI** | OpenRouter API (GPT-4o-mini) |
| **Game Data** | RAWG API |
| **Game Pricing** | CheapShark API |
| **Charts** | Recharts |
| **Email** | Resend |
| **Database** | PostgreSQL (Neon) |
| **Deployment** | Vercel |
| **Icons** | Lucide React |

---

## Design System

FrameWise uses the **Kinetic Technical Interface** design language — a dark-first, high-contrast technical aesthetic optimized for data density and readability.

- **Dark Theme** — Deep obsidian surfaces with Tech Cyan (`#00E5FF`) accents.
- **Performance Tiers** — 5-tier semantic color system (Red → Orange → Yellow → Lime → Emerald) for instant FPS readability.
- **Dual Typography** — Geist for UI, JetBrains Mono for telemetry and data.
- **8px Grid** — Strict linear grid for consistent spacing.
- **Tonal Layering** — Elevation through background color shifts instead of drop shadows.

---

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL (or SQLite for local development)

### Installation

```bash
cd fps_app
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in the required values:

```bash
cp .env.example .env
```

Key environment variables:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | NextAuth encryption secret |
| `AUTH_GITHUB_ID` | GitHub OAuth client ID |
| `AUTH_GITHUB_SECRET` | GitHub OAuth client secret |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
| `OPENROUTER_API_KEY` | OpenRouter API key for AI features |
| `RAWG_API_KEY` | RAWG API key for game data |
| `CHEAPSHARK_API_KEY` | CheapShark API key for pricing |
| `RESEND_API_KEY` | Resend API key for emails |

### Database

```bash
npx prisma generate
npx prisma db push
npm run seed
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
fps_app/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (marketing)/        # Public pages (landing, games, pricing, etc.)
│   │   ├── (auth)/             # Auth pages (login, register, reset password)
│   │   ├── (dashboard)/        # Protected user pages
│   │   └── admin/              # Admin panel pages
│   ├── components/             # React components
│   │   ├── ui/                 # Primitive UI components
│   │   ├── layout/             # Navbar, Sidebar, Footer, MobileNav
│   │   ├── shared/             # GameCard, FPSPipeline, PerformanceBar, etc.
│   │   ├── game-pricing/       # Price comparison components
│   │   └── admin/              # Admin-specific components
│   ├── features/               # Feature-based business logic modules
│   ├── actions/                # Server Actions
│   ├── services/               # External API integrations
│   │   ├── game-pricing/       # CheapShark pricing service
│   │   └── rawg.ts             # RAWG API client
│   ├── contexts/               # React contexts (CurrencyProvider)
│   ├── lib/                    # Utilities, auth config, prisma client
│   └── types/                  # TypeScript type definitions
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.ts                 # Seed data
├── docs/                       # Documentation and design specs
├── .agents/                    # Agent skills and references
└── package.json
```

---

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/[...nextauth]` | GET, POST | NextAuth authentication handler |
| `/api/auth/register` | POST | User registration |
| `/api/auth/forgot-password` | POST | Request password reset |
| `/api/auth/reset-password` | POST | Reset password |
| `/api/profile` | GET, PATCH | User profile |
| `/api/settings` | GET, PATCH | User settings |
| `/api/hardware` | GET, POST | Hardware profile |
| `/api/onboarding` | POST | Initial user setup |
| `/api/games` | GET, POST | Game catalog CRUD |
| `/api/games/[slug]` | GET, PATCH, DELETE | Single game operations |
| `/api/games/[slug]/prices` | GET | Game price comparison |
| `/api/rawg/games` | GET | RAWG API proxy |
| `/api/search` | GET | Unified search |
| `/api/ai/estimate-fps` | POST | AI FPS estimation |
| `/api/ai/chat` | POST | AI chat assistant |
| `/api/ai/generate-requirements` | POST | Generate system requirements |
| `/api/upgrade` | POST | Upgrade planner |
| `/api/currencies` | GET | List currencies |
| `/api/countries` | GET | List countries |
| `/api/contact` | POST | Contact form |
| `/api/admin/users` | GET | Admin user list |
| `/api/admin/users/[id]` | PATCH, DELETE | Admin user management |

---

## Architecture

- **Server Components by Default** — Pages and data fetching leverage React Server Components for optimal performance.
- **Server Actions** — Mutations use Next.js Server Actions with `cache()` for deduplication and caching.
- **Streaming & Suspense** — Long-running data fetches (AI, pricing) use streaming with Suspense boundaries.
- **Feature-Based Structure** — Code is organized by feature (auth, games, hardware, AI) for maintainability.
- **Clean Architecture** — Services, mappers, and utilities follow SOLID principles with clear separation of concerns.

---

## License

Private project — All rights reserved.
