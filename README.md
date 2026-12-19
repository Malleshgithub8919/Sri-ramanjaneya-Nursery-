# Sri Ramanjaneya Nursery

Responsive, frontend-only business website built with React, Vite, Tailwind CSS v4, React Router, Lucide React and Framer Motion. No backend or database is used.

## Local development and production build

Requirements: Node.js 20.19+ or 22.12+, and npm.

```bash
npm install
npm run dev
npm run build
npm run preview
```

The development command creates local WebP versions of the existing PNG images before starting Vite. The production build creates WebP images and `public/favicon.ico`, generates `robots.txt` and `sitemap.xml`, builds the Vite app, prerenders every public route, and validates the resulting files. Original photos remain in `public/images`; generated WebP files are ignored by Git and are included in `dist`.

The build outputs static HTML for the seven primary pages, all 22 plant details, all six gardening articles, and a 404 page. `vercel.json` enables clean URLs and disables the old SPA rewrite, so crawlers receive route-specific HTML and metadata.

## Public routes

- `/` — Home
- `/about` — About Us
- `/plants` and `/plants/:id` — Plant catalogue and details
- `/gardening` — Gardening tips
- `/gallery` — Gallery
- `/blog` and `/blog/:slug` — Gardening journal and articles
- `/contact` — Contact, branch names and map search

Branch locations are named in the site, but individual branch addresses and hours are not published because they have not been verified.

## Public site URL

The default production origin is `https://sri-ramanjaneya-nursery-five.vercel.app`. To use another HTTPS domain, set `VITE_SITE_URL` in the deployment environment before building. Canonicals, Open Graph URLs, JSON-LD and the generated sitemap use this origin. Do not set it to a preview URL or an unverified domain for a production deployment.

## Deploy to Vercel

1. Import the GitHub repository into Vercel and select the Vite framework preset.
2. Use `npm install` as the install command, `npm run build` as the build command, and `dist` as the output directory.
3. If using a custom domain, add it to the Vercel project, confirm it resolves over HTTPS, and set `VITE_SITE_URL` to that exact origin in the Vercel environment settings. Redeploy after changing it.
4. Confirm the deployment serves `/`, `/about`, `/plants`, `/gardening`, `/gallery`, `/blog`, `/contact`, and nested plant/article URLs with their own page titles. Vercel's `cleanUrls` setting maps generated `.html` files to extensionless URLs.

The website's map iframe is a Google Maps search for the supplied Kadiyapulanka to Pottilanka Road, Kadiyam address; it is not presented as a verified map pin. Replace it only with an official business listing/map link when confirmed.

## Google Search Console

1. Add the deployed HTTPS URL as a URL-prefix property. For a custom domain, a Domain property verified through DNS is also suitable.
2. Complete Google's ownership verification instructions. Do not put verification tokens or secrets in source code.
3. Open **Sitemaps**, submit `https://sri-ramanjaneya-nursery-five.vercel.app/sitemap.xml` (or the matching custom-domain URL), and check the processing result.
4. Use **URL Inspection** on the home page and each priority route. Run **Test live URL** first, review crawl/render details, then use **Request indexing** if appropriate.
5. Monitor indexing and enhancement reports. A successful sitemap submission or indexing request does not guarantee that Google has indexed a page; confirm status in Search Console.

## Google Business Profile preparation

Use the following supplied business information when creating or updating the profile:

- **Business name:** Sri Ramanjaneya Nursery
- **Suggested primary category:** choose the closest available category in Google's current list, such as *Plant nursery* or *Garden center*.
- **Address supplied by the business:** Kadiyapulanka to Pottilanka Road, Kadiyam, Andhra Pradesh, India
- **Contact person:** Karri Venkateswara Rao
- **Phone / WhatsApp:** +91 9885223243
- **Additional contact numbers:** +91 9966488419; +91 9985756367
- **Website:** `https://sri-ramanjaneya-nursery-five.vercel.app/`
- **Named branch locations:** Veeravaram, Dulla, Muramunda and Editha. Confirm each exact address and whether it qualifies as a separate customer-facing location before creating a separate profile.
- **Description:** Sri Ramanjaneya Nursery is a plant nursery in Kadiyam, Andhra Pradesh. The nursery offers fruit, ornamental, avenue, flowering, indoor and outdoor plants. Contact Karri Venkateswara Rao to check current plant availability, pricing and directions. The nursery also names locations in Veeravaram, Dulla, Muramunda and Editha; please contact the nursery to confirm branch addresses before visiting.

Add genuine, current nursery photographs (including the existing nursery sign photo if it accurately represents the business). Add operating hours only after the business confirms them. Do not add estimated coordinates, invented branch addresses, ratings, reviews or unofficial social accounts.

To verify a profile, sign in with the business owner's Google account, create or claim the eligible business listing, enter the real-world details consistently, and follow the verification method Google offers for that business. Google controls verification and may require additional evidence. Keep branch listings separate only when each location independently meets Google's eligibility rules.

## SEO and content notes

- Page metadata is configured in `src/seo/seoConfig.js`; reusable document metadata handling is in `src/seo/SEO.jsx`.
- `src/seo/schema.js` outputs `GardenStore` JSON-LD on the home page using only supplied business details. Hours, coordinates, `sameAs`, ratings and reviews are intentionally omitted.
- Sitemap routes are generated from the plant and article data in `src/data/content.js`.
- The WhatsApp enquiry form opens a prefilled message on the visitor's device; it does not store or send data to a backend.
- Google decides whether and when to crawl, index or rank the public pages. This project prepares crawlable output but cannot guarantee indexing or rankings.
