# Sri Ramanjaneya Nursery — Frontend Website

A responsive nursery website built with **React + Vite + JavaScript + Tailwind CSS v4 + React Router DOM + Lucide React + Framer Motion**. This is a frontend-only project: no backend or database is included.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Pages
- `/` — Home
- `/about` — About Us
- `/plants` — Plant catalogue with category filters
- `/plants/:id` — Plant detail
- `/gardening` — Gardening tips
- `/gallery` — Responsive gallery with image lightbox
- `/blog` — Gardening journal
- `/contact` — Enquiry form, WhatsApp handoff and Google Maps embed

## Before publishing — important setup
1. Replace the general Veeravaram map with the exact nursery Google Maps embed URL.
2. Confirm the exact street address and opening hours.
3. Replace illustrative stock photos with real nursery photographs and update plant names, prices and availability.
4. Replace `https://www.sriramanjaneyanursery.com` in `public/sitemap.xml` and `public/robots.txt` with the final domain.
5. Add a real favicon and social sharing image.

## SEO note
The project includes semantic page headings, route-specific document titles/descriptions, Open Graph basics, `robots.txt` and `sitemap.xml`. This is a client-rendered Vite SPA, not server-rendered HTML. For stronger search visibility, configure static prerendering for each route at deployment or use a prerendering service/plugin, and submit the sitemap in Google Search Console.

## WhatsApp form behaviour
The contact form validates fields in the browser and opens WhatsApp with a pre-filled message. It does not store or transmit enquiry data to a server.
