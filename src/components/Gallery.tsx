"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const photos = [
  "/photos/houseviewlawnandrooftop.jpeg",
  "/photos/houseviewbalcony.jpeg",
  "/photos/houseviewparking.jpeg",
  "/photos/houseviewdoorentrance.jpeg",
  "/photos/houseviewinsiekitchen.jpeg",
  "/photos/houseviewrooftopshadearea.jpeg",
  "/photos/housesideviewwindows.jpeg",
];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const startX = useRef<number | null>(null);
  const deltaX = useRef(0);

  useEffect(() => {
    if (open !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (open === null) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") setOpen(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function prev() {
    if (open === null) return;
    setOpen((s) => (s === 0 ? photos.length - 1 : (s ?? 0) - 1));
  }
  function next() {
    if (open === null) return;
    setOpen((s) => ((s ?? 0) + 1) % photos.length);
  }

  function onPointerDown(e: React.PointerEvent) {
    startX.current = e.clientX;
    deltaX.current = 0;
    (e.target as Element).setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (startX.current === null) return;
    deltaX.current = e.clientX - startX.current;
  }
  function onPointerUp(e: React.PointerEvent) {
    if (startX.current === null) return;
    const d = deltaX.current;
    startX.current = null;
    deltaX.current = 0;
    (e.target as Element).releasePointerCapture(e.pointerId);
    if (Math.abs(d) > 40) {
      if (d > 0) prev(); else next();
    }
  }

  function onWheel(e: React.WheelEvent) {
    if (open === null) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      if (e.deltaY < 0) prev(); else next();
    } else {
      if (e.deltaX < 0) prev(); else next();
    }
  }

  return (
    <section id="gallery" className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="h-font text-3xl font-semibold text-gray-900">Gallery</h2>
      <p className="mt-2 text-gray-600 max-w-2xl">A selection of homes from the estate.</p>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
        {photos.map((src, i) => (
          <button
            key={src}
            className="relative aspect-[4/3] overflow-hidden rounded-lg shadow"
            onClick={() => setOpen(i)}
          >
            <Image src={src} alt={`photo-${i}`} fill className="object-cover" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-5xl w-full h-[80vh] rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onWheel={onWheel}
            >
              <Image src={photos[open]} alt={`photo-${open}`} fill className="object-contain bg-transparent" />

              {/* Prev / Next circular buttons (dark translucent for contrast) */}
              <button onClick={prev} aria-label="Previous" className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/60">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button onClick={next} aria-label="Next" className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/60">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </button>

              {/* Close */}
              <button
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/60"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              {/* Index */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 text-white px-4 py-1 text-sm">{open + 1} / {photos.length}</div>

              {/* Thumbnails */}
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
                {photos.map((src, i) => (
                  <button key={src} onClick={() => setOpen(i)} className={`relative h-14 w-20 overflow-hidden rounded ${i===open? 'ring-2 ring-[#0b3d91]':'ring-0'}`}>
                    <Image src={src} alt={`thumb-${i}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
