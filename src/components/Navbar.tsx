"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const { totalCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-md border-b border-white/30 shadow-[0_2px_24px_rgba(122,73,0,0.08)]"
          : "bg-white border-b border-transparent"
      }`}
    >
      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] bg-[#ff7c00] z-10"
        style={{ width: `${scrollPct}%`, transition: "width 80ms linear", willChange: "width" }}
      />

      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">

          {/* Logo — with orange left-accent bar */}
          <Link
            href="/"
            className="flex flex-col leading-none pl-3 border-l-2 border-[#ff7c00]"
            onClick={() => setMenuOpen(false)}
          >
            <span className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#7a4900] tracking-[0.12em] font-light">
              SUNCOAT
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.35em] uppercase text-[#7a4900] opacity-50 font-sans font-medium -mt-0.5">
              Sun Protection
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            {["Home", "Shop", "About", "Contact"].map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
                className="text-[11px] tracking-[0.25em] uppercase font-sans font-medium text-[#7a4900] opacity-70 hover:opacity-100 transition-opacity duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#ff7c00] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <Link href="/cart" className="relative p-1.5 text-[#7a4900] hover:text-[#ff7c00] transition-colors duration-200" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#ff7c00] text-white text-[9px] flex items-center justify-center font-sans font-semibold rounded-full">
                  {totalCount > 9 ? "9+" : totalCount}
                </span>
              )}
            </Link>

            <button
              className="md:hidden p-1.5 text-[#7a4900]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <div className="w-5 flex flex-col gap-[5px]">
                <span className={`block h-px bg-current origin-center transition-all duration-250 ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
                <span className={`block h-px bg-current transition-all duration-250 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
                <span className={`block h-px bg-current origin-center transition-all duration-250 ${menuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`md:hidden fixed inset-0 top-14 sm:top-16 bg-white z-40 transition-all duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-5 pt-10 gap-1">
          {["Home", "Shop", "About", "Contact"].map((item, i) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-5 border-b border-[#f5f5dc] group"
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
            >
              <span className="font-serif text-3xl text-[#7a4900]">{item}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff7c00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 group-hover:opacity-100 transition-opacity">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          ))}
          <div className="mt-10 pt-6 border-t border-[#f5f5dc]">
            <Link href="#shop" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center">
              Shop Collection
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
