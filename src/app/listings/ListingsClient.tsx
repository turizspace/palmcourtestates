"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

export default function ListingsClient({ initial }: { initial: any[] }) {
  const [beds, setBeds] = useState<number | null>(null);
  const [phase, setPhase] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const phases = useMemo(() => Array.from(new Set(initial.map(l => l.phase))), [initial]);

  const filtered = useMemo(() => {
    return initial.filter(l => {
      if (beds && l.beds !== beds) return false;
      if (phase !== "all" && l.phase !== phase) return false;
      if (maxPrice && l.price > maxPrice) return false;
      return true;
    });
  }, [beds, phase, maxPrice, initial]);

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <select value={beds ?? ""} onChange={(e) => setBeds(e.target.value ? Number(e.target.value) : null)} className="border rounded px-3 py-2">
            <option value="">Any bedrooms</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
          </select>

          <select value={phase} onChange={(e) => setPhase(e.target.value)} className="border rounded px-3 py-2">
            <option value="all">All phases</option>
            {phases.map(p => <option key={p} value={p}>{p}</option>)}
          </select>

          <input type="number" placeholder="Max price (Ksh)" value={maxPrice ?? ""} onChange={(e)=> setMaxPrice(e.target.value? Number(e.target.value): null)} className="border rounded px-3 py-2" />
        </div>

        <div className="text-sm text-gray-600">{filtered.length} results</div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map(l => (
          <article key={l.id} className="rounded-xl overflow-hidden shadow hover:shadow-lg transition">
            <div className="relative h-44 w-full">
              <img src={l.image} className="object-cover w-full h-full" alt={l.title} />
            </div>
            <div className="p-4">
              <h3 className="h-font text-lg font-semibold">{l.title}</h3>
              <div className="text-sm text-gray-500 mt-1">{l.phase} • {l.beds} beds</div>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-gray-900 font-medium">Ksh {l.price?.toLocaleString()}</div>
                <Link href={`/property/${l.slug ?? l.id}`} className="text-sm rounded-full bg-[#0b3d91] text-white px-3 py-1">View</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
