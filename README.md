# Resonance — Notion Template Storefront

A storefront and interactive workspace preview app for 45 Notion templates, built around Notion's own visual grammar: warm paper surfaces (`#FFFFFF` / `#FAF9F6`), hairline dividers (`#E9E9E7`), tabular numbers, and live browser previews you can click through before duplicating.

## What's Inside

### 7 Flagship Operating Systems

Each flagship template ships with its own specification module, interactive Notion-style workspace tabs, and editorial mascot illustration:

| System | Category | Structure | Live Interactive Modules |
| :--- | :--- | :--- | :--- |
| **Creator OS** | Business | 12 DBs · 26 views | Multi-channel content pipeline, repurposing matrix, sponsor CRM & invoices, digital product storefront |
| **Startup OS** | Business | 13 DBs · 28 views | Live burn-rate & runway calculator, quarterly OKRs, fundraising pipeline, product roadmap & customer desk |
| **Nexus OS** | Personal Productivity | 15 DBs · 32 views | Core-5 command hub, P1–P3 sprint queue, Projects timeline & progress radar, PARA domains, monthly burn rate |
| **Book Tracker OS** | School | 8 DBs · 22 views | 4 editorial KPIs, 6 native charts, `Σ Queue Score` priority ranker, 14-day stale-book radar, Reading Wrapped |
| **Freelance OS** | Business | 18 DBs · 28 views | Studio hub, client pipeline CRM, 3-mode project boards, overdue invoice aging, effective hourly rate tracker |
| **Student OS** | School | 12 DBs · 24 views | 7-day deadline radar, credit-weighted 4.0 GPA calculator, Cornell notes with 1/3/7/21d spaced recall, internship kanban |
| **Researcher OS** | School | 14 DBs · 28 views | Literature synthesis matrix, Zettelkasten claim vault, IMRaD manuscript pacer, lab ledger, peer-review rebuttal board |

### 4 Interactive Live Workspace Spotlights

All four interactive showcases run live client-side formula engines backed by pure TypeScript telemetry modules:

- **Project Tracker** (`7 DBs · 16 views · $0`) — Portfolio burn alerts, interactive Gantt timeline, task checklists, risk heatmap, change requests, and billing telemetry.
- **CRM Template** (`10 DBs · 18 views · $9`) — Lead scoring, weighted revenue forecast pipeline, contact directory, touchpoint log, and meeting-to-task conversion.
- **Dopamine Menu** (`3 DBs · 10 views · $0`) — 7 interactive views (`Today's Plate`, `Reset Now`, sortable `Top Picks`, 5-column `Mood Match`, `Craving Swaps`, `Order Log`, and live `Insights` mood chart).
- **Travel Planner** (`6 DBs · 12 views · $0`) — 5 linked views (`Trips & Control Tower`, `Wallet & Spend Charts`, `Trip Timeline`, `Packing & Vault`, and `Day Plans & Places`).

### Storefront Capabilities

- **45 Catalog Templates** (22 free, 23 Pro) across 6 categories (`Personal Productivity`, `Health & Fitness`, `Business`, `School`, `Finance`, `Travel`) with category filters, pricing filters, sorting, live search, and a per-template **Quick-Win** line on every card.
- **Custom Notion Builds** (`/#custom-notion-builds`) — Client brief workflow and validated intake form for bespoke workspaces.
- **Instant Delivery & Library Drawer** — Sandbox checkout, receipt & blueprint `.md` generation, validated `localStorage` library hydration, and instant workspace duplication links.
- **Keyboard Navigation** — Press `Ctrl+K` / `Cmd+K` or `Ctrl+M` anywhere to open Quick Jump search, and `/` on `/templates` to focus catalog search.

## Tech Stack

- **UI**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide React
- **Build**: Vite 8
- **Tests**: Node built-in test runner (`node:test`, `node:assert/strict`) executed via `tsx`

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000`.

## Checks & Tests

```bash
# Run all unit tests
npx tsx --test src/utils/storeLogic.test.ts src/utils/flagshipSlides.test.ts src/data/dopamineAndTravelSpec.test.ts src/data/projectTrackerSpec.test.ts src/data/crmTemplateSpec.test.ts

# Type-check
npm run lint

# Production build
npm run build
```

## Design Notes

- **Typography**: DM Sans, Fraunces, and IBM Plex Mono with `tabular-nums` on every price, database count, and KPI metric.
- **Editorial Restraint**: Unboxed inline metadata separated by `·`, hairline borders instead of heavy drop shadows, and concrete copy verified by unit tests in `src/utils/storeLogic.test.ts`.
