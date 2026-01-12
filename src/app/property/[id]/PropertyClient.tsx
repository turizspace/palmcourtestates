"use client";
import Image from 'next/image';
import { useState } from 'react';
import ContactForm from '../../../components/ContactForm';
import ContactInfo from '../../../components/ContactInfo';

export default function PropertyClient({ listing }: any) {
  const photos = listing.images?.length ? listing.images.map((i: any) => (i.asset? i.asset._ref : i)) : [listing.image];
  const [index, setIndex] = useState(0);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="relative h-96 w-full rounded-lg overflow-hidden">
            <Image src={photos[index]} alt={`photo-${index}`} fill className="object-cover" />
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {photos.map((p: any, i: number) => (
              <button key={i} onClick={() => setIndex(i)} className={`relative aspect-[4/3] overflow-hidden rounded-md ${i===index? 'ring-2 ring-[#0b3d91]':''}`}>
                <Image src={p} alt={`thumb-${i}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        <aside>
          <h1 className="h-font text-2xl font-semibold">{listing.title}</h1>
          <p className="text-gray-600 mt-2">Phase: {listing.phase} • Price: Ksh {listing.price?.toLocaleString()}</p>

          <div className="mt-6 grid grid-cols-1 gap-2 text-gray-700">
            <div className="flex justify-between"><span>Bedrooms</span><strong>{listing.beds}</strong></div>
            <div className="flex justify-between"><span>Parking</span><strong>Ample</strong></div>
            <div className="flex justify-between"><span>Water</span><strong>Borehole + mains</strong></div>
            <div className="flex justify-between"><span>Security</span><strong>Gated, CCTV, Electric fence</strong></div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-medium">Contact</h3>
            <p className="text-sm text-gray-600 mt-2">For more details or to book a viewing, contact our agents directly:</p>

            <div className="mt-4">
              <ContactInfo />
            </div>
          </div>

          <div className="mt-6 text-sm text-gray-500">
            <p><strong>Nearby:</strong> 2km to Thika Superhighway, Spur Mall within 5 minutes drive.</p>
            <a target="_blank" rel="noreferrer" className="inline-block mt-3 text-[#0b3d91]" href="https://www.google.com/maps/search/Spur+Mall+Ruiru">Get directions</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
