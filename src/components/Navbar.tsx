"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const pathname = usePathname() || "/";

  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (!open) return;
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const linkClass = (href: string, opts?: { prominent?: boolean }) =>
    clsx(
      "transition",
      opts?.prominent ? "rounded-full px-5 py-2 text-sm" : "",
      pathname === href ? "text-[#0b3d91] font-semibold" : "text-gray-700 hover:text-[#0b3d91]"
    );

  return (
    <header className="w-full z-40">
      <nav className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between relative">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-gradient-to-br from-[#0b3d91] to-[#062a6a] flex items-center justify-center text-white font-bold">PC</div>
          <div>
            <div className="h-font text-xl font-semibold text-[#0b3d91]">Palm Court Estates</div>
            <div className="text-xs text-gray-500">Mugutha, Ruiru</div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/listings" className={linkClass("/listings") } aria-current={pathname === "/listings" ? "page" : undefined}>Listings</Link>
          <Link href="/#amenities" className={clsx(pathname === "/" ? "text-[#0b3d91] font-semibold" : "text-gray-700 hover:text-[#0b3d91]")}>Amenities</Link>
          <Link href="/#about" className={clsx(pathname === "/" ? "text-[#0b3d91] font-semibold" : "text-gray-700 hover:text-[#0b3d91]")}>About</Link>
          <Link href="/#contact" className={clsx(pathname === "/" ? "rounded-full px-5 py-2 text-sm text-[#0b3d91] font-semibold" : "rounded-full px-5 py-2 text-sm text-gray-700 hover:text-[#0b3d91]")}>Contact</Link>
        </div> 

        <div className="md:hidden">
          <button
            ref={buttonRef}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="text-gray-700 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0b3d91]"
          >
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 11-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {open && (
            <div
              id="mobile-menu"
              ref={menuRef}
              role="menu"
              className="absolute right-6 top-full mt-2 w-48 bg-white rounded-md shadow-lg py-2 flex flex-col gap-1 z-50"
            >
              <Link href="/listings" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" role="menuitem">Listings</Link>
              <Link href="/#amenities" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" role="menuitem">Amenities</Link>
              <Link href="/#about" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" role="menuitem">About</Link>
              <Link href="/#contact" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Contact</Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
