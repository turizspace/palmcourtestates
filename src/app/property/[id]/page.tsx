export const dynamic = "force-static";

import Link from "next/link";
import { fetchListingBySlug, fetchListings } from "../../../lib/sanity";
import PropertyClient from './PropertyClient';

export async function generateStaticParams() {
  const listings = await fetchListings();
  return listings.map((l: any) => ({ id: l.slug ?? l.id }));
}

export async function generateMetadata({ params }: any) {
  const { id } = await params;
  const listing = await fetchListingBySlug(id);
  if (!listing) return {};
  return {
    title: listing.title,
    description: listing.description ?? `Beautiful ${listing.beds}-bed maisonette at Palm Court Estates.`,
    openGraph: {
      title: listing.title,
      description: listing.description,
      images: (listing as any).images?.length ? [(listing as any).images[0].asset? (listing as any).images[0].asset._ref : (listing as any).image] : [(listing as any).image ?? '/photos/houseviewlawnandrooftop.jpeg']
    }
  };
}

export default async function PropertyPage({ params }: { params: any }) {
  const { id } = await params;
  const listing = await fetchListingBySlug(id);

  if (!listing) {
    return (
      <div className="min-h-screen bg-white">
        <header className="max-w-7xl mx-auto px-6 py-6">
          <Link href="/" className="text-sm text-gray-600 hover:text-[#0b3d91]">← Back to listings</Link>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-8">
          <p>Listing not found.</p>
        </main>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    "name": listing.title,
    "description": listing.description,
    "url": `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/property/${listing.slug ?? listing.id}`,
    "numberOfRooms": listing.beds,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mugutha",
      "addressRegion": "Ruiru",
      "addressCountry": "KE"
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="max-w-7xl mx-auto px-6 py-6">
        <Link href="/" className="text-sm text-gray-600 hover:text-[#0b3d91]">← Back to listings</Link>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <PropertyClient listing={listing} />
      </main>
    </div>
  );
}
