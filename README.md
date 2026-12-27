# Gyanpeeth — AI-Powered UPSC Preparation Platform

**Gyanpeeth** is a full-stack, real-time **UPSC Civil Services (Prelims & Mains)** preparation web platform combining a complete PostgreSQL-backed syllabus, an official India boundary interactive map, an interactive Content Graph with flashcards/quizzes/voice narration, daily newspaper RSS current affairs with English proficiency aids, AI answer evaluation, and real-time progress analytics.

- **Live App:** https://gyanpeeth-two.vercel.app/
- **Repository:** https://github.com/vamshikrishnavalle-star/Gyanpeeth

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    A["UPSC Syllabus & RSS News Feeds"] --> B["Next.js / Node API + RAG & NLP Pipeline"]
    B --> C["Neon PostgreSQL (38 Topics, 40 Charts)"]
    B --> D["AI Answer Evaluator + Flashcards / Voice"]
    C --> E["Split-View Workspace + Composite India Map (Vercel)"]
    D --> E
```

---

## Key Features

### 1. Complete 15-Subject UPSC Syllabus (Split-View Half-Tab Workspace)
- **Stored in Neon PostgreSQL** (`syllabus_subjects` & `syllabus_topics`) with **38 full topics, 40 interactive diagrams/charts, and 40 images**:
  - **Prelims & Mains:** History (6 topics), Geography (5), Polity (5), Economy (5), Environment (4), Science & Tech (4), International Relations (1), CSAT & Essay (1)
  - **Mains:** Indian Society (1), Governance & Social Justice (1), Internal Security (1), Ethics & Integrity (1)
  - **Mains Optionals:** Geography Optional, Public Administration Optional, History Optional
- **Split-View Reading UI:** Persistent left subject sidebar grouped by exam stage; clicking any topic opens a side-by-side **half-tab preview panel** (expandable full-width) with images, full Markdown notes, interactive Recharts bar/pie charts, timelines, hierarchies, flow diagrams, sub-topics, high-yield facts, UPSC trends/PYQ themes, and recommended resources.

### 2. Visual Engine — Official India Map & Synced Timeline
- **Official Composite India Boundaries:** Bundled simplified DataMeet GeoJSON (`/india-composite.geojson`) covering J&K, Ladakh, Aksai Chin, Arunachal Pradesh, Andaman & Nicobar, and Lakshadweep, paired with Mapbox `worldview === 'IN'` filtering and India-focused `fitBounds`/`maxBounds`.
- **15 Multi-Geometry Layers (Lines, Polygons, Points, Labels & Hover Popups):**
  - **Geography:** 19 Rivers & Tributaries, Himalayas & Mountain Ranges, Major Peaks & Strategic Passes, Soil Types (ICAR), Climate Zones, Mineral & Critical Belts, Biosphere Reserves & Ramsar Sites, Seismic Zones (IV–V)
  - **History:** Historical Empire Boundaries (IVC → British Raj, synced with D3 `HistoryTimeline`), Tribal Groups & PVTGs
  - **Economy:** Industrial Corridors, GDP & Tech Hubs, Major Maritime Ports
  - **Science:** ISRO Space Centres, Defence Commands & Missile Ranges
- Every layer detail panel and selected historical era links directly to its corresponding `/syllabus/<subject>` page.

### 3. Interactive Content Graph
- **11 Official GS Subjects** (`GS-I` to `GS-IV`): Polity, History, Geography, Indian Society, Governance, International Relations, Economy, Environment, Science & Tech, Internal Security, and Ethics & Case Studies.
- **3 Interactive Modes per Module (`SubjectPage`):** **Deep Dive** (key provisions, landmark cases, exam tips), **Active Recall Flashcards** (click-to-flip), and **Quick Check Quiz** (instant grading + explanations).
- **Voice Read-Aloud Narration:** Web Speech API **Listen / Stop Audio** button for hands-free revision.
- **Cross-Subject Concept Map (`MindMapView`):** Interactive node-edge diagram linking interdisciplinary UPSC themes (e.g., *Art 21 Privacy ↔ DPDP Cyber ↔ e-Gov*, *Art 48A ↔ WPA/EPA 1986 ↔ Net Zero*).
- **Crash-Proof AI Practice Engine:** Lazily initializes Gemini and automatically falls back to live PostgreSQL PYQs (`/api/questions?pyqOnly=true`) if `GEMINI_API_KEY` is unset client-side.

### 4. Daily News, Current Affairs & English Proficiency
- Aggregates public RSS feeds from **The Hindu**, **Times of India**, **PIB**, and **PRS India** via server-side ingestion (`/api/cron/daily-sync`).
- Enriches articles with **UPSC GS relevance**, **English Proficiency editorial vocabulary** (`word`, `meaning`, `usage`), and **précis takeaways**, plus PDF export (`jsPDF`).
- Includes an in-app **Sync / Refresh Now** action button, source filters, and Redis/Postgres status indicator.

### 5. Real-Time Analytics, PYQs & Automated CI/CD
- **Cache-Aside Architecture:** Hot reads served from **Upstash Redis** with automatic fallback to **Neon PostgreSQL**.
- **Authenticated Analytics (`/api/analytics`):** Firebase JWT-verified endpoints tracking study sessions, 7-day trends, weak areas, and SM-2 revision queues.
- **Automated Daily & Weekly Sync:** Configured via both **Vercel Cron** (`vercel.json`) and **GitHub Actions** (`.github/workflows/sync-upsc-data.yml` with `workflow_dispatch` manual trigger).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript (`~5.8`), Vite 6, React Router v7, Tailwind CSS v4, Framer Motion (`motion`), `lucide-react`, `react-markdown`, `jspdf` |
| **State & Data** | Zustand (`visualStore`, `userStore`), TanStack React Query, `react-hook-form`, `zod` |
| **Visualization & Maps** | Mapbox GL JS (`worldview: 'IN'` + composite India GeoJSON), D3.js, Recharts, `react-zoom-pan-pinch` |
| **Database & Cache** | **Neon Postgres** (`@neondatabase/serverless` + Drizzle ORM), **Upstash Redis** (`@upstash/redis`), **Cloud Firestore** (user profiles/sessions), **Neo4j** (optional knowledge graph sync in `server.ts`) |
| **Backend & Serverless** | Vercel Serverless Functions (`/api/*`), Node.js / Express (`server.ts` local dev & optional Neo4j API), `express-rate-limit`, `fast-xml-parser`, `jose` (Firebase JWT verification) |
| **Auth** | Firebase Authentication (Google Sign-In) + Firestore Security Rules |
| **AI** | Google Gemini API (`@google/genai`) |
| **CI/CD & Hosting** | Vercel (production + preview deploys + Cron), GitHub Actions (`sync-upsc-data.yml`) |

---

## Project Structure

```text
Gyanpeeth/
├── .github/workflows/
│   └── sync-upsc-data.yml          # Daily/weekly + manual CI/CD data sync
├── api/                            # Vercel Serverless API routes
│   ├── _lib/
│   │   ├── auth.ts                 # Firebase JWT (jose) & CRON_SECRET verification
│   │   ├── db.ts                   # Neon Postgres Drizzle client
│   │   ├── redis.ts                # Upstash Redis cache-aside helpers
│   │   └── seedData.ts             # Canonical syllabus & PYQ seed exports
│   ├── cron/
│   │   └── daily-sync.ts           # RSS ingestion + Gemini enrichment + DB upsert + cache invalidation
│   ├── analytics.ts                # GET/POST real-time user analytics & sessions
│   ├── current-affairs.ts          # Cached news + English proficiency feed
│   ├── questions.ts                # Cached PYQs + attempt tracking & mastery updates
│   └── syllabus.ts                 # Cached full categorized UPSC syllabus
├── public/
│   ├── india-composite.geojson     # Simplified official India composite boundaries (75.8 KB)
│   ├── manifest.json               # PWA manifest
│   └── sw.js                       # Network-first service worker (gyanpeeth-cache-v2)
├── scripts/
│   └── seed-db.ts                  # Standalone Drizzle seed & verification script for Postgres
├── src/
│   ├── components/
│   │   ├── common/SubjectPage.tsx  # Interactive Study Studio (Deep Dive, Flashcards, Quiz, Voice)
│   │   ├── content-graph/
│   │   │   └── MindMapView.tsx     # Cross-subject interactive UPSC Concept Map
│   │   ├── map/
│   │   │   ├── IndiaMap.tsx        # Official India Mapbox + multi-geometry renderer
│   │   │   └── indiaGeoData.ts     # Accurate rivers, Himalayas, passes & thematic layers
│   │   ├── syllabus/
│   │   │   └── TopicDiagram.tsx    # Recharts bar/pie + timeline/hierarchy/flow renderer
│   │   ├── timeline/               # D3 Historical Timeline synced with IndiaMap
│   │   ├── polity/, history/, geography/, economy/, environment/, science/
│   │   └── ErrorBoundary.tsx       # Auto-resets on browser back/forward (popstate)
│   ├── data/
│   │   ├── upscTypes.ts            # Shared syllabus TypeScript interfaces & slugify helper
│   │   ├── upscSyllabusPart1.ts    # History, Geography, Polity (full notes, images, diagrams)
│   │   ├── upscSyllabusPart2.ts    # Economy, Environment, Science & Tech
│   │   ├── upscSyllabusPart3.ts    # Society, Governance, IR, Security, Ethics, CSAT/Essay, Optionals
│   │   ├── upscFullSyllabus.ts     # Unified 15-subject export
│   │   ├── contentGraphData.ts     # Rich modules for Polity, Geo, Economy, Environment
│   │   └── contentGraphExtra.ts    # Rich modules for Society, Governance, IR, Security, Ethics
│   ├── db/schema.ts                # Drizzle PostgreSQL schema (7 tables)
│   ├── lib/apiClient.ts            # Auth-aware fetch helper attaching Firebase ID token
│   ├── pages/                      # 15 lazy-loaded pages (with lazyWithRetry chunk recovery)
│   └── stores/                     # Zustand stores (visualStore, userStore)
├── drizzle.config.ts               # Drizzle Kit config
├── firestore.rules                 # Declarative Firestore ownership & immutability rules
├── server.ts                       # Local Express/Vite dev server + optional Neo4j sync
└── vercel.json                     # SPA rewrites (excluding /api/*) & Vercel Cron schedule
```

---

## Recent Major Changes

- **Real-Time Database & Cache Layer:** Added Neon PostgreSQL schema (`syllabus_subjects`, `syllabus_topics`, `questions`, `current_affairs`, `study_sessions`, `user_topic_mastery`, `sync_logs`), Drizzle ORM, Upstash Redis cache-aside helpers, and Vercel Serverless `/api/*` endpoints.
- **Full Syllabus Expansion & Split-View UI:** Expanded and seeded all **15 UPSC subjects (38 topics, 40 diagrams/charts, 40 images)** into Neon PostgreSQL with persistent left subject sidebar and expandable right half-tab reading panel. Increased small text sizes across the syllabus UI for readability.
- **Official India Map Upgrade:** Bundled simplified composite India borders (`india-composite.geojson`), applied Mapbox `worldview === 'IN'`, added **19 rivers/tributaries**, **Himalayas & mountain ranges**, and **major peaks/passes**, fixed Point-layer rendering, and linked every layer to `/syllabus/<subject>`.
- **Interactive Content Graph:** Replaced all thin placeholder modules with rich GS-I–GS-IV Deep Dive notes, Active Recall Flashcards, Quick Check Quizzes, Web Speech API read-aloud narration, live sidebar search, and a cross-subject Concept Map.
- **CI/CD Data Pipeline:** Added GitHub Actions daily/weekly workflow (`sync-upsc-data.yml`), Vercel Cron, and an in-app **Sync / Refresh Now** button pulling public RSS feeds (**The Hindu**, **Times of India**, **PIB**, **PRS India**) with English proficiency vocabulary.
- **Stability & Blank-Screen Fixes:** Replaced cache-first `sw.js` with network-first `gyanpeeth-cache-v2`, added `lazyWithRetry` for Vite chunk deployments, added `popstate` auto-reset to `ErrorBoundary`, removed the failing `test/connection` Firestore probe, and moved `GoogleGenAI` initialization inside handlers.

---

## Environment Variables

Copy `.env.example` to `.env` (never commit `.env`):

```env
GEMINI_API_KEY="your-gemini-api-key"
APP_URL="https://gyanpeeth-two.vercel.app"
VITE_MAPBOX_TOKEN="pk.your-mapbox-token"
DATABASE_URL="postgresql://user:pass@ep-xxxx.aws.neon.tech/neondb?sslmode=require"
UPSTASH_REDIS_REST_URL="https://xxxx.upstash.io"
UPSTASH_REDIS_REST_TOKEN="your-upstash-token"
CRON_SECRET="your-random-secret"
VITE_FIREBASE_PROJECT_ID="gyanpeeth-9108f"

# Optional Neo4j AuraDB (used by local/Node server.ts)
NEO4J_URI="neo4j+s://xxxx.databases.neo4j.io"
NEO4J_USER="your-neo4j-user"
NEO4J_PASSWORD="your-neo4j-password"
```

---

## Run Locally & Push Database Schema

```bash
# 1. Install dependencies
npm install

# 2. Push Drizzle schema to Neon Postgres (with DATABASE_URL set)
npx drizzle-kit push --force

# 3. Seed all 15 UPSC subjects, 38 topics (images & diagrams), and PYQs
npx tsx scripts/seed-db.ts

# 4. Run local dev server
npm run dev

# 5. Build for production
npm run build
```
