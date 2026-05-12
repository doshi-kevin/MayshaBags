---
name: Maysha Bags — Storefront + Admin (v1)
description: E-commerce site for a bag brand with a procedural 3D hero and a localhost admin panel for product CRUD.
date: 2026-05-11
---

# Maysha Bags — Design Spec (v1)

## Goal

Ship a fresh, motion-driven e-commerce site for "Maysha Bags" with a unique homepage and a localhost admin panel to add/edit/delete products. SQLite-backed, runs locally with `npm run dev`.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind v4
- Prisma + SQLite (`prisma/dev.db`)
- React Three Fiber + drei for the 3D hero
- Motion (`motion/react`) for scroll/UI animation
- Zod for admin form validation

## Brand system

- Vibe: modern playful (Telfar/Baggu-coded)
- Background `#F8F7F4` · Text `#0A0A0F` · Accent **lime `#D4FF3A`** (single accent)
- Display: Instrument Serif (italic, oversized) · Body: Inter

## Homepage sections

1. Hero — procedural 3D tote bag, scroll/cursor responsive, oversized "MAYSHA" wordmark, single CTA
2. Featured products — asymmetric bento grid (1 large + 2 small)
3. Manifesto — single oversized line with word-by-word reveal
4. Category marquee — infinite lime ticker
5. Lookbook — 4-up grid with staggered fade-in
6. Footer — wordmark, newsletter, socials

## Routes

- Public: `/`, `/products`, `/products/[slug]`, `/cart`
- Admin (no auth, localhost only): `/admin`, `/admin/products`, `/admin/products/new`, `/admin/products/[id]/edit`

## Data model

```
Product {
  id          Int      @id @default(autoincrement())
  name        String
  slug        String   @unique
  description String
  priceCents  Int
  color       String   // hex
  category    String
  images      String   // JSON-encoded string[]
  stock       Int      @default(0)
  featured    Boolean  @default(false)
  createdAt   DateTime @default(now())
}
```

Cart lives in `localStorage` (no auth → no DB cart).

## Out of scope (v1)

Real auth, real payments, orders, reviews, search, i18n, transactional email.

## Acceptance

- `npm install && npm run db:setup && npm run dev` brings the site up on `http://localhost:3000`
- Homepage renders the 3D bag and all six sections
- Admin can create, edit, delete a product; changes reflect on the storefront
- Cart can add/remove items and persist on refresh
