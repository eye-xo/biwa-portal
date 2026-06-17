# BIWA Connect — Member Portal (MVP)

The authenticated member portal for **BIWA Leaders** — the web equivalent of the
"BNI Connect" app, where a logged-in member records referral activity (slips),
reviews their Alliance roster and member profiles, and brings in visitors.

This is a **standalone React SPA**, separate from the marketing website
(`../website`, Next.js). It runs entirely on **mock data** today, architected so
the dummy data swaps for real backend APIs in Phase 2 **without touching any
component** (see _The data seam_ below). It will later be linked from the
marketing site via a "Member Login" CTA.

> Demo build on fictional, BIWA-branded sample data. No real members, no BNI
> trademarks.

## Stack

Vite · React 19 · TypeScript (strict) · Tailwind CSS v4 (design tokens reused
verbatim from the website) · React Router v6 · TanStack Query v5 · Zustand ·
React Hook Form + Zod · lucide-react · date-fns.

## Run it

```bash
yarn install
yarn dev        # http://localhost:5173
yarn build      # type-check (tsc -b) + production build
yarn preview    # serve the production build
```

On first load you land on `/login` — a mock **"sign in as"** picker. Pick any
seed member (the demo defaults to Ujjwal Chugh, a leader of the Alchemist
Alliance) to explore the portal from their seat.

## The data seam (why Phase 2 is painless)

```
Component → React Query hook (src/hooks/*) → service (src/services/*) → { mock: src/mocks/db | live: src/services/http }
```

- Components never fetch — they call a hook.
- Services hold the only `if (API_MODE === 'mock') … else …` branch. Identical
  signatures in both modes.
- Mock mode reads/writes a **mutable in-memory store** (`src/mocks/db.ts`) with
  simulated latency, so creating a slip instantly updates the feed and dashboard
  after query invalidation.
- **No component or feature imports from `src/mocks/` directly** — verified with:
  `grep -rn "from \"@/mocks" src/features src/components` (returns nothing).

Phase 2: implement the `live` branch in each service against real endpoints and
set `VITE_API_MODE=live` in `.env`. Hooks, components, routing, and design are
untouched. `src/types/index.ts` is the API contract.

## What's built

**Tier 1** — Mock auth · responsive shell (desktop sidebar ↔ mobile bottom-nav at
768px) · Dashboard (member header, next meeting, this-week's slips, 6m/12m/Lifetime
stats) · Slips feed (Given/Received) + create Referral + Closed-Business + slip
detail with referral status update · Members roster + worldwide search + rich
profile (GAINS/TOPS/testimonials/business, Refer prefill, closed-business privacy
rule) · Visitors invite wizard + register a visit.

**Tier 2** — Learning-Credit & One-to-One slip creation · Community (Groups,
Connections with accept/ignore, Testimonials with write/toggle/delete, Events) ·
Profile view + GAINS/TOPS editors · Account privacy settings · Notifications · Tips.

## Structure

See `src/`: `app/` (router, providers), `components/{ui,layout,shared}`,
`features/*` (one folder per domain), `services/*`, `hooks/*`, `mocks/*`,
`types/`, `lib/`, `store/`. Design tokens live in `src/styles/app.css`
(`@theme` block copied from the website).
