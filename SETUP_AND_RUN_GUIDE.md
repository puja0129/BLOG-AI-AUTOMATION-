# 🚀 BlogAI Platform — Complete Setup, Technology Stack & Run Guide

This guide contains everything required to install, configure, and run the **BlogAI Enterprise Platform** (Natural Human Content Engine, Smart Image Studio, Multi-Website Hub, and Autonomous Workers) on your local machine or server.

---

## 1. Technology Stack Overview

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Monorepo Engine** | TurboRepo + NPM Workspaces | Node $\ge 20$, Turbo 2.x | Multi-project orchestration (`apps/backend`, `apps/frontend`, `apps/workers`) |
| **Frontend Framework** | Next.js (App Router) | 14.2.3 | SSR & Client-side UI, Route Handlers |
| **UI Styling** | Sage & Cream Design System | CSS3 Variables | Minimal, calm, natural, responsive aesthetic (`#A4B59A`, `#E6E2D4`, `#F7F5F0`) |
| **Rich Text Editor** | TipTap Core & Extensions | 2.3.0 | Headings, highlights, tables, live character count, surgical section replacing |
| **Visual Charts** | Recharts | 2.12.7 | Analytics, token consumption, quality distribution |
| **Backend API** | NestJS | 10.3.0 | Modular REST API, Dependency Injection, Guards, Filters, Interceptors |
| **Primary Database** | PostgreSQL + pgvector | 16 | Relational data + 1536-dimensional semantic vector embeddings |
| **Database ORM** | Prisma ORM | 5.12.0 | Schema migration, type-safe queries, relation mapping |
| **In-Memory Cache & Queue** | Redis | 7.2 (Alpine) | BullMQ job queue management, distributed mutex locks, rate limiting |
| **Background Workers** | BullMQ | 5.7.0 | 14 asynchronous pipeline queues with dead-letter queue (DLQ) retry |
| **AI Intelligence Layer** | OpenAI / Gemini / Claude | Latest SDKs | Multi-model orchestration (GPT-4o, Gemini 1.5 Pro, Claude 3.5 Sonnet) |
| **Smart Image Providers** | Unsplash, Pexels, Google CSE, DALL-E 3 | REST / SDK | Licensed stock search, brand media library, photorealistic generation |
| **Storage & Media** | Cloudflare R2 / AWS S3 / Local | S3 API | WebP/AVIF responsive images, company whitepapers, document RAG |
| **Document Parsers** | pdf-parse, mammoth, cheerio | Latest | Extracts semantic chunks from PDF, DOCX, HTML, and TXT files |

---

## 2. Databases & Infrastructure Required

The system requires two core infrastructure services:

1. **PostgreSQL 16 with `pgvector` extension**:
   - Stores users, workspaces, websites, blog posts, prompt templates, analytics, and RAG knowledge chunks (`vector(1536)`).
   - Default Port: `5432`
   - Database Name: `blogai_db`
   - User/Password: `blogai` / `blogai_password`
2. **Redis 7.2**:
   - Powers all 14 BullMQ background queues (research, outline, writing, quality check, image generation, publishing, repurposing).
   - Default Port: `6379`
3. **Optional S3 / Cloudflare R2**:
   - For image and PDF document storage. By default, local filesystem storage (`./uploads`) is used if S3 keys are omitted.

---

## 3. Prerequisites Checklist

Ensure the following tools are installed on your system:
- **Node.js**: `v20.x` or higher ([Download Node.js](https://nodejs.org/))
- **NPM**: `v10.x` or higher (packaged with Node.js)
- **Docker & Docker Compose**: ([Download Docker Desktop](https://www.docker.com/products/docker-desktop/)) — needed for 1-click Postgres + Redis setup.
- **Git**: For version control.

---

## 4. Package Installation Step-by-Step

Follow these exact steps from the root directory (`d:\blogaiauto`):

### Step 4.1: Install Root and Workspace Dependencies
Run from the root of the project:
```bash
# In d:\blogaiauto
npm install
```
*Note: Because this is an npm workspaces monorepo, running `npm install` at the root will automatically resolve and install dependencies across all workspaces (`apps/backend`, `apps/frontend`, and `apps/workers`).*

### Step 4.2: Install Workspace Specific Packages (If running individually)
If you ever want to install or update dependencies for an individual sub-project:

```bash
# Backend dependencies
cd apps/backend
npm install
cd ../..

# Frontend dependencies
cd apps/frontend
npm install
cd ../..

# Workers dependencies
cd apps/workers
npm install
cd ../..
```

### Step 4.3: Generate Prisma Client
The Prisma database client must be generated so that TypeScript recognizes all database models:
```bash
# From root
npm run db:generate

# Or directly in apps/backend
cd apps/backend
npx prisma generate
cd ../..
```

---

## 5. Environment Variables Configuration (`.env`)

Copy `.env.example` to `.env` in the root directory:
```bash
copy .env.example .env
```

Ensure your `.env` contains:
```ini
# --- Database Connection (PostgreSQL with pgvector) ---
DATABASE_URL="postgresql://blogai:blogai_password@localhost:5432/blogai_db?schema=public"

# --- Redis Configuration ---
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# --- JWT Secrets ---
JWT_SECRET=super_secret_jwt_key_development_2026
JWT_EXPIRY=15m
JWT_REFRESH_SECRET=super_secret_refresh_key_development_2026
JWT_REFRESH_EXPIRY=7d

# --- AI Providers (Add at least ONE key to enable live AI features) ---
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-1.5-pro
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
DEFAULT_AI_PROVIDER=openai

# --- Image Provider APIs (Optional for Smart Image Studio) ---
UNSPLASH_ACCESS_KEY=
PEXELS_API_KEY=
GOOGLE_CUSTOM_SEARCH_API_KEY=
GOOGLE_SEARCH_ENGINE_ID=

# --- App Ports ---
NODE_ENV=development
PORT=4000
FRONTEND_URL=http://localhost:3000
API_URL=http://localhost:4000

# --- Storage (Defaults to local) ---
STORAGE_PROVIDER=local
```

---

## 6. How to Run the Platform (Step-by-Step)

### Option A: Standard Local Development (Recommended)

#### Step 1: Start PostgreSQL and Redis via Docker
From the root directory, start the containerized databases:
```bash
npm run docker:up
# Or: docker-compose up -d postgres redis
```
Verify the containers are healthy:
```bash
docker ps
```
*(You should see `blogai_postgres` on port 5432 and `blogai_redis` on port 6379).*

#### Step 2: Push Database Schema
Sync the Prisma schema with your PostgreSQL database:
```bash
npm run db:migrate
# Or: cd apps/backend && npx prisma db push
```

#### Step 3: Start the NestJS Backend API
In a new terminal window:
```bash
cd apps/backend
npm run dev
```
- **Backend API URL:** `http://localhost:4000`
- **Swagger API Docs:** `http://localhost:4000/api/docs`
- **Health Check:** `http://localhost:4000/health`

#### Step 4: Start the BullMQ Background Workers
In a second terminal window:
```bash
cd apps/workers
npm run dev
```
- Listens to 14 BullMQ queues (`content-research`, `content-outline`, `content-writing`, `content-check`, `image-generation`, etc.).

#### Step 5: Start the Next.js Frontend
In a third terminal window:
```bash
cd apps/frontend
npm run dev
```
- **Frontend App URL:** `http://localhost:3000`

---

### Option B: 1-Click All-in-One Turbo Command
If you have Docker running, you can start all apps simultaneously using TurboRepo from the root directory:
```bash
npm run dev
```
*TurboRepo will start `apps/backend` (port 4000) and `apps/frontend` (port 3000) in parallel.*

---

### Option C: Quick Windows Batch Launchers
For Windows users, we have created convenient one-click batch scripts in `d:\blogaiauto`:
1. `start-db.bat`: Launches Postgres and Redis in background.
2. `start-backend.bat`: Spawns backend on port 4000 in a new CMD window.
3. `start-frontend.bat`: Spawns frontend on port 3000 in a new CMD window.
4. `start-workers.bat`: Spawns background workers in a new CMD window.
5. `start-all.bat`: Runs all four services in one click!

---

## 7. How the System Works End-to-End

### 1. Research & Content Brief Generation (`/brief`)
- User inputs a target topic, primary keyword, and target audience.
- AI crawls search intent and compares top SERP competitor gaps.
- Compiles semantic entities, required source reliability thresholds, and a visual diagram blueprint.
- Exports a complete brief to Markdown or directly routes to the Blog Editor.

### 2. Company Profile & RAG Knowledge Retrieval (`/knowledge`)
- Users upload whitepapers, architecture guides, and technical incident reports (PDF, DOCX, TXT).
- Files are parsed, chunked, and vectorized with 1536-dimensional embeddings.
- Verified practitioner observations from the **First-Hand Experience Vault** are retrieved to supply authentic Google E-E-A-T credentials.

### 3. Natural Human Writing Engine (`/editor`)
- The generation agent adheres to Rules 1–20: authentic tone, conversational peer-to-peer cadence, and a strict ban on AI clichés.
- Drafts feature varied sentence lengths, concrete engineering mechanics, and real numbers.

### 4. Fact Verification & Fact Confidence Map
- All factual claims extracted in the draft are cross-referenced with source authority weights:
  - 🟢 **Verified Claim** ($\ge 80/100$): Official specs, peer review, internal data.
  - 🟡 **Needs Review** ($50\text{--}79/100$): Uncited assertion.
  - 🔴 **Disputed Claim** ($< 50/100$): Contradicts established literature.
- Clicking any claim in the editor highlights its source documentation and confidence score.

### 5. Surgical Section Rewriting
- Rather than discarding or regenerating the entire article when an H2/H3 section needs refinement, the user triggers the **Surgical Rewriter**.
- Targets goals like *"Remove AI Clichés"*, *"Add Concrete Example"*, or *"Deepen Technical Depth"*, replacing only that section while keeping the rest intact.

### 6. Information Gain Audit
- Compares the draft against top ranking SERP pages.
- Calculates an Information Gain score out of 100 based on unique insights, proprietary telemetry, and missing angles.

### 7. Smart Image Decision Workflow (`/media`)
- Analyzes every article section and evaluates whether a visual is genuinely required.
- Priority order:
  1. Semantic reuse of existing media library asset.
  2. Approved, licensed stock image search (Unsplash/Pexels).
  3. AI image generation (documentary photorealism, no neon tropes).
  4. Deterministic Mermaid / SVG flowcharts for technical concepts.
- Quality checked against 10 criteria ($\ge 85/100$ required).
- Sent to the **Human Approval Queue** for 1-click approval or regeneration.

### 8. Schema.org JSON-LD & Title CTR Testing (`/schemas`)
- Generates validated `TechArticle`, `BlogPosting`, `FAQPage`, and `HowTo` rich snippets with author `sameAs` entity links.
- Tests 5 headline variations across psychological angles with pixel-width truncation prevention ($\le 580\text{px}$) and a Google SERP simulator.

### 9. Multi-Website Publishing & Repurposing (`/repurpose`, `/websites`, `/calendar`)
- Publishes to WordPress, Ghost, or custom Webhooks.
- 1-click repurposes the article into LinkedIn posts, X threads, newsletters, and carousel slides.
- Schedules across the visual drag-and-drop Content Calendar.
- Monitors ongoing content performance for decay, keyword cannibalization, and broken links (`/content-refresh`).

---

## 8. Verifying Platform Health

Visit `http://localhost:3000/health` or `http://localhost:4000/health` to verify:
- **NestJS REST API**: Healthy (HTTP 200)
- **PostgreSQL Database**: Connected (pgvector enabled)
- **Redis Server**: Connected (PING/PONG)
- **BullMQ Queues**: 14 Queues Active
- **AI Providers**: Initialized
- **Prisma Studio (Optional Visual DB Browser)**:
  ```bash
  cd apps/backend
  npx prisma studio
  ```
  Opens at `http://localhost:5555`.
