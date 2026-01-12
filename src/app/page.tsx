export const dynamic = "force-static";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";
import ContactForm from '../components/ContactForm';
import ContactInfo from '../components/ContactInfo';
import Link from "next/link"; 

export default async function Home() {
  const listings = await (await import("../lib/sanity")).fetchListings();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />

        <section id="listings" className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="h-font text-3xl font-semibold text-gray-900">Available Maisonettes</h2>
          <p className="mt-2 text-gray-600 max-w-2xl">4 & 5-bedroom all-ensuite units with private gardens and secure compound living.</p>

          <div className="mt-8 grid gap-8 grid-cols-1 md:grid-cols-2">
            {listings.slice(0,2).map((l:any) => (
              <article key={l.id} className="rounded-xl overflow-hidden shadow-lg">
                <div className="relative h-64 w-full">
                  <img src={l.image} className="object-cover w-full h-full" alt={l.title} />
                </div>
                <div className="p-6 bg-white">
                  <h3 className="h-font text-2xl font-semibold">{l.title}</h3>
                  <p className="text-gray-600 mt-2">Phase: {l.phase} • Price: Ksh {l.price?.toLocaleString()}</p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-gray-600">
                    <li>Semi-open plan kitchen</li>
                    <li>Private garden & rooftop terrace</li>
                    <li>24/7 security, CCTV, electric fence</li>
                    <li>Borehole water + sewer connection</li>
                  </ul>

                  <div className="mt-6 flex gap-3">
                    <a href={`/property/${l.slug ?? l.id}`} className="rounded-full bg-[#0b3d91] px-4 py-2 text-white">View details</a>
                    <Link href="/#contact" className="rounded-full border border-gray-200 px-4 py-2">Enquire</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Gallery />

        <section id="about" className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="h-font text-2xl font-semibold">Why Palm Court Estates</h2>
          <p className="mt-2 text-gray-600">Secure family living with modern finishes, proximity to Thika Superhighway, and community amenities designed for comfort and convenience.</p>
        </section>

        <section id="contact" className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="h-font text-2xl font-semibold">Contact</h2>
          <p className="mt-2 text-gray-600">For more details or booking, contact our agents directly:</p>

          <div className="mt-6">
            {/* Contact information (from JSON) */}
            {/* @ts-ignore */}
            <ContactInfo />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
