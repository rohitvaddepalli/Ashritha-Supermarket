# Ashritha Supermarket — Brand Website

A fresh, modern, responsive, **static** corporate brand website for **Ashritha Supermarket** (*Part of Ashritha Group*), built strictly in accordance with the **Approved Feature Blueprint v2.0**.

> **Scope note:** This is an editorial, informational brand website only. It intentionally excludes e-commerce, SKU catalogues, pricing, promotions engines, shopping lists, carts, accounts, contact submission forms, backend APIs, browser local storage, and tracking/analytics.

## Routes

| Route | Module | Highlights |
| --- | --- | --- |
| `/` | Homepage | Brand hero, Ashritha Group intro, 6 departments preview, welcoming design pillars, static lemon rice editorial feature, sample store preview, Visit Us callout |
| `/departments/` | Core Departments | Editorial showcase of Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, and Home care with quick jump links |
| `/experience/` | In-Store Experience | Store atmosphere hero, four quiet principles, thoughtful store standards (atmosphere pills & editorial tags), and static kitchen stories (*Tomato pappu*, *Lemon rice*, *Vegetable upma*) |
| `/stores/` | Store Directory | Fictional sample entries (`Demo Market A`, `Demo Market B`) with labelled search, area filter dropdown, live result count, reset control, and empty search state |
| `/about/` | About | Corporate introduction, *Part of Ashritha Group* identity, brand purpose, and navigation cards |
| `/contact/` | Contact & Assistance | Quick-navigation cards, informational help topics, and pre-publication client input checklist (no submission form) |
| `/privacy/` | Privacy Notice (Draft) | Draft static-site privacy disclosures pending client legal approval |
| `/404.html` | Custom 404 | Friendly error page with recovery links |

## Design System & Visual Assets

- **Colour tokens:** Leaf `#14583F`, Cream `#FFFAEF`, Mango `#FFBF38`, Tomato `#B63824`, Ink `#192E25`
- **Typography:** Self-hosted `@fontsource/nunito` (headings) and `@fontsource/dm-sans` (body, minimum `16px`) bundled locally with system fallbacks — no external Google Fonts CDN calls
- **Imagery:** 11 cohesive sunlit editorial photographs stored locally in `public/images/` (`hero-market.jpg`, `experience-aisles.jpg`, 6 department photos, and 3 kitchen story photos) with zero text, logos, or price tags
- **Accessibility & polish:** One `<h1>` per page, skip-to-content link, visible focus indicators, keyboard-accessible mobile drawer (`aria-expanded`, `Escape` close, focus return), `44px+` touch targets, `prefers-reduced-motion` support, and clean header contrast when scrolled

## Tech Stack

- **Framework:** Next.js `15.5.x` App Router with static export (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`)
- **Language:** Strict TypeScript (`noUncheckedIndexedAccess`, `noImplicitOverride`)
- **Styling:** Tailwind CSS v4 + CSS variables in `src/app/globals.css`
- **Icons:** `lucide-react`
- **Testing:** Vitest + React Testing Library (`jsdom`) for unit/component tests; Playwright for browser acceptance tests across `360px`, `390px`, `768px`, and `1440px`

## Independent Setup & Commands

No external credentials, databases, or backend services are required to install, build, test, or preview.

### Install
```bash
npm install
npx playwright install chromium
```

### Development
```bash
npm run dev
```

### Typecheck & Lint
```bash
npm run typecheck
npm run lint
```

### Unit & Component Tests (Vitest)
```bash
npm test
```

### Build Static Export (`out/`)
```bash
npm run build
```

### Preview Static Export
```bash
npm run preview
```
Serves `out/` locally at `http://127.0.0.1:4173` with proper `404.html` handling and direct route resolution.

### Browser Acceptance Tests (Playwright)
Build `out/` first, then run:
```bash
npm run test:e2e
```
If you already have a local Chromium binary and want to skip downloading Playwright's managed browser, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` before running `npm run test:e2e` or `scripts/capture-screenshots.mjs`.

### Capture Desktop & Mobile Screenshots
```bash
node scripts/capture-screenshots.mjs
```
Generates **18 PNG screenshots** in `screenshots/`: full-page desktop (`1440px`) and mobile (`390px`) captures for all 7 routes plus the custom 404 page, along with the Store Directory empty search state (`desktop-09-stores-empty-state-1440.png`) and the open mobile navigation drawer (`mobile-09-menu-open-390.png`).

## Verified Checks

- `npm run typecheck` — passed (0 errors)
- `npm run lint` — passed (0 errors, 0 warnings)
- `npm test` — `14/14` passed across 2 test files (`src/lib/__tests__/stores.test.ts`, `src/components/__tests__/StoreDirectory.test.tsx`)
- `npm run build` — static export generated cleanly into `out/` (all routes prerendered, all 11 images exported to `out/images/`)
- `npm run test:e2e` — `6/6` passed (direct entry & refresh, metadata, single `<h1>`, lazy images & reveal visibility, primary/footer navigation, store search/filter/empty state/reset, mobile menu & `Escape` focus return, custom `404`, zero horizontal overflow across `360px` / `390px` / `768px` / `1440px`, zero forms on `/contact/`, empty `localStorage` / `sessionStorage`)

## Deployment

This project exports a completely self-contained static site into `out/`. Deploy `out/` directly to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, or S3/object storage) with no environment variables or server runtime required.

## Project Structure

```text
src/
  app/                # App Router pages, layout, globals.css, icon.svg, sitemap, robots, not-found
  components/         # Reusable brand & editorial UI components (+ component tests)
  data/               # Centralised static brand copy, departments, kitchen stories, sample stores
  lib/                # Store search/filter helpers (+ unit tests)
  types/              # CSS module declarations
public/
  images/             # 11 locally bundled editorial photographs (no external URLs)
scripts/
  serve-out.mjs       # Zero-dependency static preview server for out/
  capture-screenshots.mjs
tests/
  e2e/site.spec.ts    # Playwright acceptance & responsive smoke tests
screenshots/          # 18 desktop (1440px) & mobile (390px) verification screenshots
ashritha-supermarket-plan.md
```

## Explicit Project Exclusions

In accordance with Blueprint v2.0, the following are intentionally excluded:
- Product SKU catalogues, pack-size selectors, prices, offers, promo codes, and rotating promo banners
- Meal ingredient checklists, shopping lists, carts, list counters, and browser `localStorage` / `sessionStorage` state
- Customer registration, login, checkout, online payments, delivery, pickup, or reservations
- Contact/lead submission forms, backend APIs, databases, CRM integrations, chatbots, and tracking/analytics

## Client Inputs Required Before Publication

- Approved Ashritha Supermarket logo and official brand guidelines
- Approved corporate copy, brand story, mission, and department descriptions
- Licensed store, produce, and editorial photography with usage rights
- Verified store names, street addresses, opening hours, facilities, and map links
- Verified customer support phone numbers and email addresses
- Legally approved privacy policy replacing the draft notice
