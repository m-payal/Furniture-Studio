# Furniture Studio — Next.js + Tailwind

A responsive, animated furniture storefront with category tabs, product cards, cart drawer,
and a trends page backed by simple API routes.

## Quickstart

```bash
# 1) Install dependencies
npm install

# 2) Run the dev server
npm run dev
# Open http://localhost:3000
```

## Tech

- Next.js 14 App Router
- TailwindCSS
- Framer Motion (animations)
- Headless UI (drawer)
- Recharts (trends visualization)
- Simple API routes serving JSON in `/app/api/*`

## Notable paths

- `/` — Hero + Explore tabs
- `/category/[slug]` — Category listing with price slider + sort
- `/product/[id]` — Product detail
- `/visualize` — Trends chart
- `/api/products` and `/api/trends` — JSON APIs
