const fs = require('fs');
const path = require('path');

const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const publicDir = path.join(__dirname, '..', 'public');
const outPath = path.join(publicDir, 'sitemap.xml');

async function fetchListingsFromSanity() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (!projectId) return null;

  try {
    const { createClient } = require('@sanity/client');
    const client = createClient({ projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production', apiVersion: '2024-01-01', useCdn: true });
    const query = `*[_type == "listing"]{ 'slug': slug.current }`;
    const res = await client.fetch(query);
    return res.map((r) => ({ slug: r.slug }));
  } catch (err) {
    console.error('Sanity fetch failed, falling back to fixtures', err);
    return null;
  }
}

async function main() {
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);

  let listings = await fetchListingsFromSanity();

  if (!listings) {
    // Fallback fixtures — keep in sync with src/lib/sanity.FALLBACK_LISTINGS
    listings = [
      { slug: 'waterfront-5-bed' },
      { slug: 'garden-4-bed' },
      { slug: 'horizon-5-bed' },
    ];
  }

  const staticUrls = ['/', '/listings'];
  const listingUrls = listings.map(l => `${base}/property/${l.slug}`);
  const urls = [...staticUrls.map(p => `${base}${p}`), ...listingUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (url) => `  <url>\n    <loc>${url}</loc>\n  </url>`
    )
    .join('\n')}\n</urlset>`;

  fs.writeFileSync(outPath, xml, 'utf8');
  console.log('Wrote sitemap to', outPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});