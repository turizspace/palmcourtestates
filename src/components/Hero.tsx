"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  "/photos/houseviewlawnandrooftop.jpeg",
  "/photos/houseviewbalcony.jpeg",
  "/photos/houseviewparking.jpeg",
  "/photos/houseviewdoorentrance.jpeg",
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [paused]);

  function prev() {
    setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  }
  function next() {
    setIndex((i) => (i + 1) % slides.length);
  }

  return (
    <section className="relative w-full overflow-hidden">
      <div
        className="relative h-[70vh] w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence initial={false} mode="wait">
          {slides.map((src, i) =>
            i === index ? (
              <motion.div
                key={src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
              >
                <Image src={src} alt={`slide-${i}`} fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/25" />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-5xl mx-auto px-6 text-white">
            <h1 className="h-font text-4xl md:text-6xl font-semibold leading-tight">
              Luxury 4 & 5-Bedroom Maisonettes in Mugutha, Ruiru
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Gated communities with borehole water supply, 24/7 security, and
              spacious private gardens — only 2km from the Thika Superhighway.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                href="/listings"
                className="rounded-full bg-white text-[#0b3d91] px-6 py-3 font-medium shadow hover:opacity-95"
              >
                View listings
              </Link>
              <Link
                href="/#contact"
                className="rounded-full border border-white/30 text-white px-6 py-3 font-medium hover:bg-white/5"
              >
                Schedule a visit
              </Link>
            </div> 
          </div>
        </div>

        {/* Controls */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20">
          <button onClick={prev} aria-label="Previous" className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20">
          <button onClick={next} aria-label="Next" className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 w-8 rounded-full ${i === index ? 'bg-white' : 'bg-white/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
