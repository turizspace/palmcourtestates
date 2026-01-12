export const dynamic = "force-static";

import fs from 'fs';
import path from 'path';
import { NextResponse } from "next/server";

const staticSitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');

export async function GET() {
  // Prefer the pre-generated sitemap in public/ (created by preexport script)
  if (fs.existsSync(staticSitemapPath)) {
    const xml = fs.readFileSync(staticSitemapPath, 'utf8');
    return new NextResponse(xml, { headers: { "Content-Type": "application/xml" } });
  }

  // Fallback: generate on the fly (used in non-export builds)
  try {
    const { fetchListings } = await import('../../lib/sanity');
    const listings = await fetchListings();
    const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const staticUrls = ["/", "/listings"];
    const listingUrls = listings.map((l: any) => `${base}/property/${l.slug ?? l.id}`);
    const urls = [...staticUrls.map(p => `${base}${p}`), ...listingUrls];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`)
      .join('\n')}\n</urlset>`;

    return new NextResponse(xml, { headers: { "Content-Type": "application/xml" } });
  } catch (err) {
    return new NextResponse('');
  }
}
