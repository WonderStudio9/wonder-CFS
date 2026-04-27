# Wonder Client Filter System — Unified Landing Page

Next.js 14 + Tailwind + Framer Motion. Single-page marketing site with 3-vertical switcher (Interior / Real Estate / Healthcare).

## Setup

```bash
cd cfs-website
npm install
cp .env.example .env.local
# fill in Razorpay keys, Meta Pixel, GA4
npm run dev
```

## Deploy

```bash
vercel --prod
```

## URL params

- `?v=interior` — Interior Design (default)
- `?v=realestate` — Real Estate
- `?v=healthcare` — Healthcare

UTM params are auto-captured and forwarded to Razorpay notes + GHL booking.
