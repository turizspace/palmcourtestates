import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2024-01-01",
      useCdn: true,
    })
  : null;

const builder = client ? imageUrlBuilder(client) : null;
export function urlFor(source: any) {
  if (!builder) return null;
  return builder.image(source);
}

// Fallback sample data if SANITY not configured
export const FALLBACK_LISTINGS = [
  { id: "1", title: "5-Bed Maisonette - Waterfront", price: 22000000, beds: 5, phase: "Waterfront", slug: "waterfront-5-bed", image: "/photos/houseviewbalcony.jpeg", description: "5-Bed all-ensuite maisonette featuring semi-open kitchen, private garden and rooftop terrace." },
  { id: "2", title: "4-Bed Maisonette - Garden Court", price: 18000000, beds: 4, phase: "Garden Court", slug: "garden-4-bed", image: "/photos/houseviewparking.jpeg", description: "4-Bed modern maisonette with ample parking and large windows for natural light." },
  { id: "3", title: "5-Bed Maisonette - Horizon", price: 19500000, beds: 5, phase: "Horizon", slug: "horizon-5-bed", image: "/photos/houseviewlawnandrooftop.jpeg", description: "Comfortable family maisonette with secure perimeter and borehole water." },
];

export async function fetchListings() {
  if (!client) return FALLBACK_LISTINGS;
  const query = `*[_type == "listing"]{_id, title, price, beds, phase->name, "slug": slug.current, "image": mainImage}`;
  try {
    const res = await client.fetch(query);
    return res.map((r: any) => ({ id: r._id, title: r.title, price: r.price, beds: r.beds, phase: r.phase, slug: r.slug, image: r.image }));
  } catch (err) {
    console.error("Sanity fetch error", err);
    return FALLBACK_LISTINGS;
  }
}

export async function fetchListingBySlug(idOrSlug: string) {
  // Fallback: match by slug or numeric/id in local fallback data
  if (!client) return FALLBACK_LISTINGS.find((l) => l.slug === idOrSlug || l.id === idOrSlug) ?? null;

  // Try fetching by slug first
  const bySlugQuery = `*[_type == "listing" && slug.current == $value][0]{_id, title, price, beds, description, phase->name, "slug": slug.current, "images": imageGallery}`;
  try {
    let r = await client.fetch(bySlugQuery, { value: idOrSlug });
    // If not found, try by _id
    if (!r) {
      const byIdQuery = `*[_type == "listing" && _id == $value][0]{_id, title, price, beds, description, phase->name, "slug": slug.current, "images": imageGallery}`;
      r = await client.fetch(byIdQuery, { value: idOrSlug });
    }

    if (!r) return FALLBACK_LISTINGS.find((l) => l.slug === idOrSlug || l.id === idOrSlug) ?? null;

    return {
      id: r._id,
      title: r.title,
      price: r.price,
      beds: r.beds,
      description: r.description,
      phase: r.phase,
      slug: r.slug,
      images: r.images,
    };
  } catch (err) {
    console.error("Sanity fetch error", err);
    return FALLBACK_LISTINGS.find((l) => l.slug === idOrSlug || l.id === idOrSlug) ?? null;
  }
}
