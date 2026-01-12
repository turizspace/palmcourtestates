Static export instructions

This project is now prepared for a fully static export using Next.js `next export`.

Notes & limitations
- API routes (e.g., `src/app/api/contact/route.ts`) are serverless and are NOT included in a static export. For lead capture use one of:
  - A third-party form endpoint (e.g., Formspree, Netlify Forms, or a configured SendGrid/SMTP endpoint)
  - Client-side direct integration with a service (fetch to an external API)
  - Deploy to a platform that supports serverless functions (Vercel) instead of a static export
- Sanity (optional): If you rely on Sanity at build time, ensure `NEXT_PUBLIC_SANITY_PROJECT_ID` is set during build. If not set, the app will fall back to fixture data.

How to build a static site

1. Install dependencies:

   npm install

2. Build and export:

   npm run export

This runs `next build` and `next export` producing an `out/` folder with static HTML files ready to be served by any static host (Netlify, GitHub Pages, S3 + CloudFront, etc.).

Recommended next steps
- If you need contact submissions to persist, wire the form to a third-party provider or deploy serverless functions on a platform that supports them (Vercel/GCP/AWS/Lambda).
- Optionally enable smooth scrolling and header offset for anchor navigation by adding `html { scroll-behavior: smooth; }` and adjusting anchor offsets via CSS and JS if the fixed header overlaps content.