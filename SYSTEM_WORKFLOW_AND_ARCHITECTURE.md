# 🏛️ BlogAI Studio — System Architecture & Workflow Blueprint

This document illustrates the complete architectural blueprint, service topologies, data pipelines, and visual workflow diagrams for the **BlogAI Enterprise Platform**.

---

## 1. High-Level System Architecture Diagram

```mermaid
flowchart TB
    subgraph ClientLayer["🖥️ Frontend Client Layer (Next.js 14 - Sage & Cream UI)"]
        UI_Dash["Dashboard & Global Website Switcher\n(/dashboard, /websites)"]
        UI_Editor["Natural Human Content Editor\n(/editor - TipTap + Confidence Map)"]
        UI_Brief["Content Brief Generator\n(/brief - Intent & Gaps)"]
        UI_Knowledge["RAG Knowledge Vault\n(/knowledge - Docs & Experience)"]
        UI_Image["Smart Image Studio\n(/media - Quality Gate & Approval)"]
        UI_Cal["Content Calendar & Planner\n(/calendar, /planner)"]
        UI_Schema["Schema.org & Title CTR Studio\n(/schemas)"]
        UI_Ops["Repurpose & Content Refresh\n(/repurpose, /content-refresh)"]
    end

    subgraph APILayer["⚡ Backend API Layer (NestJS 10 REST & WebSockets)"]
        API_Gateway["API Gateway & JWT / RBAC Guard\n(Port 4000)"]
        Mod_Auth["Auth & Users Module"]
        Mod_Blog["Blogs & Workflows Module"]
        Mod_AI["AI Multi-Model Provider Module\n(OpenAI, Gemini, Claude)"]
        Mod_Knowledge["RAG Knowledge & Embeddings Module"]
        Mod_Media["Smart Image Automation Module"]
        Mod_SEO["SEO, Keywords & Schema Module"]
        Mod_Publish["Publishing Adapter Module\n(WordPress, Ghost, Webhooks)"]
        Mod_Health["Telemetry & Queue Health Module"]
    end

    subgraph QueueLayer["🔄 Asynchronous Processing Layer (BullMQ & Redis 7.2)"]
        Q1["1. content-research"]
        Q2["2. content-outline"]
        Q3["3. content-writing"]
        Q4["4. content-check (Anti-AI)"]
        Q5["5. fact-checking (Confidence Map)"]
        Q6["6. image-decision & generation"]
        Q7["7. image-quality-check (>= 85)"]
        Q8["8. image-optimization (WebP/AVIF)"]
        Q9["9. publishing-sync"]
        Q10["10. repurpose-multiplatform"]
        DLQ["Dead Letter Queue (DLQ) & Retry"]
    end

    subgraph DataLayer["💾 Persistence & Storage Layer"]
        DB_PG[("PostgreSQL 16\n(Relational Schema: 50+ Tables)")]
        DB_Vector[("pgvector Extension\n(1536-dim Semantic Embeddings)")]
        DB_Redis[("Redis 7.2\n(Queue State & Distributed Locks)")]
        Store_S3[("S3 / Cloudflare R2 / Local\n(Responsive WebP Media & PDFs)")]
    end

    ClientLayer -->|REST / Bearer Token| API_Gateway
    API_Gateway --> Mod_Auth & Mod_Blog & Mod_AI & Mod_Knowledge & Mod_Media & Mod_SEO & Mod_Publish & Mod_Health

    Mod_Blog & Mod_Media & Mod_Publish -->|Dispatch Jobs| QueueLayer
    QueueLayer --> Mod_AI

    Mod_Knowledge -->|Store Chunks & Embeddings| DB_Vector
    Mod_Blog & Mod_Auth & Mod_SEO --> DB_PG
    QueueLayer <--> DB_Redis
    Mod_Media --> Store_S3
```

---

## 2. Natural Human Content Engine Workflow Diagram (Req 1–50)

```mermaid
flowchart TD
    Start([User Target Topic & Keyword]) --> Step1["Step 1: Content Brief Generation\n(/brief)\n- Intent Classification\n- Competitor SERP Gaps\n- Semantic Entities\n- Required Citation Standards"]

    Step1 --> Step2["Step 2: Company RAG Knowledge Retrieval\n(/knowledge)\n- Vector similarity search across PDFs/DOCXs\n- Retrieve verified observations from\nFirst-Hand Experience Vault"]

    Step2 --> Step3["Step 3: Dynamic Outline Architecture\n- Dynamic intent-driven structure\n- Anti-cookie-cutter formatting\n- Plan deterministic Mermaid/SVG diagrams"]

    Step3 --> Step4["Step 4: Draft Generation (Rules 1-20)\n- Conversational peer-to-peer cadence\n- Purge all prohibited AI filler clichés\n('In today's digital world', 'game changer', etc.)\n- Varied sentence and paragraph rhythm"]

    Step4 --> Step5["Step 5: Fact-Checking & Confidence Scoring\n- Extract all factual claims\n- Score source reliability (0-100)\n- Flag conflicts with authoritative literature"]

    Step5 --> Step6{"All Claims\nVerified?"}
    Step6 -- "🟢 Score >= 80" --> Step7["Step 6: Information Gain Audit\n- Measure unique value vs Top 5 SERPs\n- Check telemetry data & proprietary angles"]
    Step6 -- "🟡 Review / 🔴 Conflict" --> Surgical["Step 5b: Surgical Section Rewriter\n(/editor)\n- Replace only the flagged section\n- Inject verified company data\n- Keep rest of draft intact"]
    Surgical --> Step5

    Step7 --> Step8["Step 7: Schema.org & CTR Optimization\n(/schemas)\n- TechArticle / FAQPage JSON-LD\n- 5 tested headline angles\n- <= 580px Google snippet verification"]

    Step8 --> Ready([Draft Ready for Smart Visuals & Approval])
```

---

## 3. Smart Blog Image Automation Workflow Diagram (Req 51–66)

```mermaid
flowchart TD
    Draft[Article Section Requiring Visual] --> Step1["Analyze Content & Determine Visual Type\n(ImagePromptAgent: Photograph, Infographic, Diagram, or Table)"]

    Step1 --> Decision{"Is Technical\nor Conceptual?"}
    Decision -- "Flowchart / Architecture" --> DiagramGen["Deterministic Diagram Generator\n- Mermaid.js Syntax\n- Clean Vector SVG\n- Zero Generative Halucinations"]
    Decision -- "Photograph / Realism" --> SourceCheck{"Search Connected\nMedia Library"}

    SourceCheck -- "Match Found" --> Reuse["Semantic Media Reuse\n- Zero token cost\n- Brand-consistent asset"]
    SourceCheck -- "No Match" --> StockSearch{"Search Approved\nStock (Unsplash/Pexels)"}

    StockSearch -- "High Relevance" --> StockUse["Use Licensed Stock Photo\n- Author attribution\n- License URL attached"]
    StockSearch -- "No Match / Google" --> GoogleCheck{"Google Custom\nSearch Engine"}

    GoogleCheck -- "Verified License" --> GoogleUse["Use Verified Web Asset"]
    GoogleCheck -- "Unverified / No Match" --> AI_Gen["AI Image Generation\n(DALL-E 3 / Imagen)\n- 35mm camera perspective\n- Natural diffused lighting\n- Zero generic neon/AI tropes"]

    DiagramGen & Reuse & StockUse & GoogleUse & AI_Gen --> QCheck["10-Point Image Quality Gate\n(ImageQualityCheckerService)\n- Resolution & Composition\n- Text artifacts & Hand realism\n- Subject relevance"]

    QCheck --> GateScore{"Quality Score\n>= 85/100?"}
    GateScore -- "NO (< 85)" --> AutoRetry["Auto-Regenerate with Adjusted Lighting & Prompt"]
    AutoRetry --> QCheck

    GateScore -- "YES (>= 85)" --> ApprovalQueue["Human Approval Queue\n(/media Studio)\n- 1-Click Approve\n- Regenerate\n- Search Another\n- Upload Own"]

    ApprovalQueue --> UserApproved["Approved by Human Editor"]
    UserApproved --> Optimize["Image Optimization Pipeline\n- Convert to SEO slug filename\n- Generate WebP & AVIF formats\n- Create 1200x630 OG hero image\n- Write contextual ALT text"]
    Optimize --> FinalAsset([Embedded in Final Blog Post])
```

---

## 4. Multi-Website & Editorial Lifecycle Diagram (Req 67–101)

```mermaid
flowchart LR
    subgraph MultiBrand["🌐 Multi-Brand Hub (/websites)"]
        Site1["Brand A (US Global - English)"]
        Site2["Brand B (India / Gujarat Hub - Gujarati & Hindi)"]
        Site3["Brand C (EU Enterprise - German & French)"]
    end

    subgraph Calendar["📅 Content Calendar (/calendar)"]
        Col1["Ideas"] --> Col2["Planned"]
        Col2 --> Col3["In Production"]
        Col3 --> Col4["Review / Gate"]
        Col4 --> Col5["Scheduled"]
        Col5 --> Col6["Published"]
    end

    subgraph Publishing["🚀 Syndication Hub (/publishing)"]
        P_WP["WordPress REST API\n(Categories, Tags, Featured Img)"]
        P_Ghost["Ghost Admin API\n(Lexical HTML format)"]
        P_Web["Custom Webhooks\n(JSON payload to Next.js/Shopify)"]
    end

    subgraph Repurpose["⚡ Repurposing Studio (/repurpose)"]
        R_LI["LinkedIn Thought Leadership Post"]
        R_X["X / Twitter 7-Tweet Thread"]
        R_News["Email Newsletter Summary"]
        R_Car["Slide-by-Slide Social Carousel"]
        R_Vid["60-Second Short Video Script"]
    end

    subgraph Maintenance["↻ SEO Maintenance (/content-refresh)"]
        M_Decay["Content Decay Alert (> 12 mo decline)"]
        M_Cann["Search Intent Cannibalization Check"]
        M_Link["Broken External Link & Dead Image Audit"]
        M_V2["Create Non-Destructive V2 Refresh Draft"]
    end

    MultiBrand --> Calendar
    Calendar --> Publishing
    Publishing --> Repurpose
    Publishing --> Maintenance
    Maintenance -->|Refresh Trigger| Calendar
```

---

## 5. End-to-End User Step-by-Step Walkthrough

| Step | User Action | System Engine Action | Key Visual Feature |
| :--- | :--- | :--- | :--- |
| **1. Ideation & Planning** | User visits `/planner` or `/brief` and inputs a topic (e.g. *PostgreSQL Partitioning*). | Scrapes top 5 Google SERP results, extracts competitor gaps, maps search intent, and identifies core semantic entities. | Interactive gap analysis card with must-win angles and required authoritative citation levels. |
| **2. Grounding in Knowledge** | User visits `/knowledge` to verify company whitepapers or adds a verified incident postmortem. | Documents are parsed into semantic chunks and embedded in PostgreSQL via `pgvector`. | First-Hand Experience Vault card with verified metrics (*"p95 drop from 4.2s to 380ms"*). |
| **3. Natural Drafting** | User opens `/editor` and triggers article generation. | `ContentAgent` drafts sections applying **Rules 1–20**: human conversational rhythm, concrete engineering mechanics, zero AI clichés. | Clean typography using Playfair Display & Inter in Sage & Cream palette. |
| **4. Fact Verification** | User clicks the **Map** tab in the editor side panel. | `ClaimCitationService` extracts all factual assertions and assigns reliability scores ($0\text{--}100$). | Stacked Fact Confidence Bar (green = verified, yellow = review, red = conflicting) + primary documentation links. |
| **5. Surgical Improvement** | User identifies a section needing a real example or clearer explanation. | User clicks **Surgical Rewriter**, selects improvement goal, reviews side-by-side diff, and clicks *Apply*. | Replaces only that specific H2/H3 section while leaving the rest of the draft untouched. |
| **6. Information Gain Audit** | User clicks the **Gain** tab in the editor side panel. | Evaluates proprietary data points, failure mode playbooks, and gives an Information Gain score out of 100. | Gain Score ring and competitive gap opportunities (*"Add comparison table for Redis Sentinel vs Cluster"*). |
| **7. Smart Image Curation** | Background worker evaluates section image requirements. | Checks existing media library $\rightarrow$ licensed stock $\rightarrow$ AI photorealism $\rightarrow$ deterministic Mermaid/SVG diagrams. | Human approval card in `/media` displaying the 10-point quality score ($\ge 85$) and 1-click Approve button. |
| **8. Schema & CTR Tuning** | User visits `/schemas` to select high-CTR titles and generate structured data. | Evaluates 5 headline variations across psychological angles with pixel-width limits ($\le 580\text{px}$). | Pixel-accurate Google Search SERP snippet simulation and valid Schema.org JSON-LD code block. |
| **9. Publishing & Scheduling** | User schedules the post in `/calendar` or pushes to `/publishing`. | Connects via WordPress / Ghost REST API with automated categories, SEO slug filenames, and alt text. | Drag-and-drop kanban lanes across calendar statuses. |
| **10. Multi-Channel Repurposing** | User visits `/repurpose` with the published article. | Generates tailored LinkedIn post, X thread, newsletter excerpt, carousel slides, and video script. | Tabbed multi-channel editor with 1-click copy for social syndication. |
| **11. Continuous SEO Refresh** | System periodically audits live articles in `/content-refresh`. | Tracks rankings and impressions; alerts if traffic decays or cannibalization occurs. | Automated non-destructive V2 refresh proposal highlighting outdated facts and broken links. |
