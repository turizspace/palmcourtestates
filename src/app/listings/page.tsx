export const dynamic = "force-static";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { fetchListings } from "../../lib/sanity";
import ListingsClient from './ListingsClient';

export default async function ListingsPage() {
  const listings = await fetchListings();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <header className="mb-6">
          <h1 className="h-font text-2xl font-semibold">Listings</h1>
          <p className="text-sm text-gray-600 mt-1">Browse available 4 & 5-bedroom maisonettes across our phases.</p>
        </header>

        <ListingsClient initial={listings} />
      </main>

      <Footer />
    </div>
  );
}
