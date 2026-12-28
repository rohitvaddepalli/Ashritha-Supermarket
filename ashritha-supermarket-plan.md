# Ashritha Supermarket Brand Website

## Goal
Build a fresh, modern, static Next.js corporate brand website for **Ashritha Supermarket** (*Part of Ashritha Group*) strictly matching Blueprint v2.0 — editorial storytelling, six core departments, kitchen stories, informational sample store directory, and full accessibility/testing deliverables with zero e-commerce or persistence.

## Stack & Design Tokens
- **Framework:** Next.js App Router (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`), strict TypeScript, Tailwind CSS
- **Fonts:** Self-hosted `@fontsource/nunito` (headings) + `@fontsource/dm-sans` (body, min `16px`) with local fallbacks
- **Palette:** Leaf `#14583F`, Cream `#FFFAEF`, Mango `#FFBF38`, Tomato `#B63824`, Ink `#192E25`
- **Icons & Motion:** `lucide-react`; subtle GPU-accelerated transitions (`prefers-reduced-motion` compliant)
- **Imagery:** Cohesive bespoke editorial photography stored locally in `public/images/`
- **Testing:** Vitest (unit tests) + Playwright (multi-viewport E2E & screenshots at `360px`, `390px`, `768px`, `1440px`)

## Tasks
- [x] Task 1: Run `ui-ux-pro-max` design system lookup and draft implementation plan → Verify: `ashritha-supermarket-plan.md` exists in project root
- [x] Task 2: Generate cohesive editorial grocery/store photography into `public/images/` (hero, interior, 6 departments, 3 kitchen stories) → Verify: 11 crisp images exist locally with no text/price tags
- [x] Task 3: Initialize independent Next.js project with strict TypeScript, Tailwind CSS, local fonts, Lucide icons, Vitest, and Playwright → Verify: `package.json`, lockfile, `next.config.ts`, `tsconfig.json` present
- [x] Task 4: Create CSS theme tokens, self-hosted typography, and centralized static data (`src/data/*`) plus store search/filter helpers (`src/lib/stores.ts`) → Verify: strict TS types, zero e-commerce terms/fake contacts
- [x] Task 5: Build reusable editorial layout & UI components (`Header`, `Footer`, `BrandMark`, `Container`, `SectionHeader`, `EditorialReveal`, `DepartmentCard`, `StoryCard`, `StoreDirectory`, `CalloutBanner`) → Verify: accessible keyboard nav, 44px touch targets, frosted sticky header
- [x] Task 6: Implement all 7 App Router pages (`/`, `/departments`, `/experience`, `/stores`, `/about`, `/contact`, `/privacy`) + custom `not-found.tsx` and metadata/sitemap/robots → Verify: one `<h1>` per page, direct entry/refresh ready
- [x] Task 7: Write Vitest unit tests (`src/lib/__tests__/`) and Playwright acceptance suite (`tests/e2e/site.spec.ts`) covering nav, mobile menu, store search/filter/empty state, 404, reduced motion, metadata, and 4 viewports → Verify: `npm run test` and `npm run test:e2e` pass
- [x] Task 8: Build static export (`out/`), capture desktop and mobile screenshots into `screenshots/`, verify zero console errors/overflow, and write thorough `README.md` → Verify: `out/` complete, README documents install/dev/test/build/preview

## Done When
- [x] All 7 routes + custom 404 render cleanly from static `out/` export with zero external runtime dependencies
- [x] Unit tests, Playwright E2E tests, TypeScript check, and lint all pass
- [x] Desktop (1440px) and mobile (390px) screenshots captured and visually inspected
- [x] Explicit blueprint exclusions and sample/draft disclaimers strictly upheld
