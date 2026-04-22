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

  const navItems = ["Home", "Shop", "About", "Contact"];

  return (
    <>
      {/* ── Header ── */}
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
          className="absolute bottom-0 left-0 h-[2px] bg-[#ff7c00] z-10 transition-none"
          style={{ width: `${scrollPct}%`, willChange: "width" }}
        />

        <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">

            {/* Logo */}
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
              {navItems.map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
                  className="text-[11px] tracking-[0.25em] uppercase font-sans font-medium text-[#7a4900] opacity-70 hover:opacity-100 transition-opacity duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#ff7c00] after:transition-all after:duration-200 hover:after:w-full"
                >
                  {item}
                </Link>
              ))}
            </div>

            {/* Right: cart + hamburger */}
            <div className="flex items-center gap-3 sm:gap-5">
              <Link
                href="/cart"
                className="relative p-1.5 text-[#7a4900] hover:text-[#ff7c00] transition-colors duration-200"
                aria-label="Cart"
              >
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

              {/* Hamburger */}
              <button
                className="md:hidden p-1.5 text-[#7a4900] touch-manipulation"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                <div className="w-5 flex flex-col gap-[5px]">
                  <span className={`block h-[1.5px] bg-current origin-center transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
                  <span className={`block h-[1.5px] bg-current transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
                  <span className={`block h-[1.5px] bg-current origin-center transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
                </div>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile menu overlay ── outside <header> to avoid backdrop-filter containment ── */}
      <div
        aria-hidden={!menuOpen}
        className="md:hidden fixed inset-0 z-[200] pointer-events-none"
        style={{ top: 0 }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/20 transition-opacity duration-300"
          style={{ opacity: menuOpen ? 1 : 0 }}
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer panel — slides down from top */}
        <div
          className="absolute left-0 right-0 bg-white shadow-xl pointer-events-auto overflow-hidden"
          style={{
            top: "56px",
            transform: menuOpen ? "translateY(0)" : "translateY(-10px)",
            opacity: menuOpen ? 1 : 0,
            transition: "transform 300ms cubic-bezier(0.19,1,0.22,1), opacity 250ms ease",
            pointerEvents: menuOpen ? "auto" : "none",
          }}
        >
          <div className="flex flex-col px-5">
            {navItems.map((item, i) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-5 border-b border-[#f5f5dc] group"
                style={{
                  transitionDelay: menuOpen ? `${i * 40}ms` : "0ms",
                  transform: menuOpen ? "translateY(0)" : "translateY(-6px)",
                  opacity: menuOpen ? 1 : 0,
                  transition: `transform 300ms cubic-bezier(0.19,1,0.22,1) ${i * 40}ms, opacity 250ms ease ${i * 40}ms`,
                }}
              >
                <span className="font-serif text-2xl sm:text-3xl text-[#7a4900]">{item}</span>
                <svg
                  width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="#ff7c00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            ))}

            <div
              className="py-6"
              style={{
                transform: menuOpen ? "translateY(0)" : "translateY(-6px)",
                opacity: menuOpen ? 1 : 0,
                transition: `transform 300ms cubic-bezier(0.19,1,0.22,1) ${navItems.length * 40}ms, opacity 250ms ease ${navItems.length * 40}ms`,
              }}
            >
              <Link
                href="#shop"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full justify-center"
              >
                Shop Collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
