# Project Overview

## 1. Goals
Build a complete, production-ready, CMS-agnostic computer and electronics e-commerce DEMO website.
- Clean Next.js App Router architecture with strict TypeScript and Tailwind CSS.
- CMS-agnostic: Products are fetched from an external CMS (WooCommerce, headless CMS, or custom REST API) or local mock data for the demo. No local product database or admin upload.
- Advanced attribute normalization and brand resolution to handle messy, inconsistent real-world catalog data.
- Interactive PC Builder with full compatibility rules and graceful handling of missing data.
- Built-in data health auditing tool (`/data-health` and `npm run data:audit`).
- Complete SEO optimization: SSR/ISR, dynamic OpenGraph, JSON-LD schemas, robots.txt, sitemap.xml, canonical tags.

## 2. Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Validation**: Zod
- **Testing**: Node 24 native test runner (`node:test` + `node:assert`)
- **Image Optimization**: `next/image` with remote patterns configured

## 3. Design Tokens & Visual Reference (Star Tech Inspired)
Visual and catalog demo reference: [Star Tech Bangladesh](https://www.startech.com.bd/) (used for visual layout structure, category hierarchy, and token inspiration alongside uploaded section mockups; implemented in `tailwind.config.ts`):

### Colors (`theme.extend.colors.brand` — 60/30/10 Storefront System)
- **60% Primary Blue**: `brand.blue` `#2563EB`, `brand.blueDark` `#1D4ED8`, `brand.blueDeep` / `brand.navy` `#1E3A8A`, `brand.navydark` `#172554` (header bar, deep royal footer & mobile drawer, active nav pills, section headers, links, secondary actions)
- **30% Light Gray & Neutral Surfaces**: `brand.grayBg` `#F8FAFC`, `brand.card` `#FFFFFF`, `brand.border` `#E2E8F0`, `brand.textMain` `#0F172A`, `brand.textMuted` `#475569`, `brand.flashBg` `#F8FAFC`, `brand.flashBgEnd` `#EFF6FF` (page canvas, product image stages, card containers, spec table stripes)
- **10% Tech Orange Accent**: `brand.orange` `#F97316`, `brand.orangeHover` `#EA580C`, `brand.badgePurple` `#F97316` (unified Save/discount badges), `brand.countdownRed` `#F97316`, `brand.storeGold` `#F97316`, `brand.storeGoldHover` `#EA580C` (primary CTAs, discount badges, sale prices, countdown digits, active gallery thumbnails)
- **Banner & Promo Gradients**: `brand.promoBlueFrom` `#2563EB` → `brand.promoBlueTo` `#1E3A8A`, `brand.promoRedFrom` `#F97316` → `brand.promoRedTo` `#EA580C`, `brand.storeCyan` `#2563EB` / `brand.storeBlue` `#1D4ED8` / `brand.storeNavy` `#1E3A8A`, `brand.flashPosterBlueFrom` `#1E3A8A` → `brand.flashPosterBlueTo` `#2563EB`, `brand.flashPosterOrangeFrom` `#EA580C` → `brand.flashPosterOrangeTo` `#F97316`, `brand.megaRibbonFrom` `#1E3A8A` → `brand.megaRibbonMid` `#2563EB`
- **Semantic Status Badges**: Emerald (`In Stock` & `Compatible`), Amber (`Pre-Order`, `Warning`, `Unverified`), Rose/Red (`Out of Stock` & `Incompatible`)

### Typography (`theme.extend.fontFamily`)
- `fontFamily.sans`: `var(--font-sans), "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif`
- Clear tabular numbers (`tabular-nums`) for prices, counter badges, and specification matrices

### Radii, Shadows & Layout (`tailwind.config.ts`)
- **Container max-width**: `max-w-site` (`1320px`)
- **Border Radius**: `rounded-card` (`6px`), `rounded-control` (`4px`)
- **Box Shadows**:
  - `shadow-card`: `0 1px 4px rgba(8, 22, 33, 0.06)`
  - `shadow-cardHover`: `0 6px 18px rgba(8, 22, 33, 0.1)`
  - `shadow-nav`: `0 2px 6px rgba(8, 22, 33, 0.06)`
  - `shadow-dock`: `0 6px 20px rgba(8, 22, 33, 0.35)`
- **Compact E-Commerce Grid**: `p-3` to `p-5` cards with bottom-right sticky Compare & Cart dock (`FloatingActions`)
