"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useCallback } from "react";
import { useCart } from "@/context/CartContext";
import { products, Product } from "@/data/products";

type Tab = "description" | "fabric" | "coverage" | "care" | "sizing";

const tabs: { id: Tab; label: string; shortLabel: string }[] = [
  { id: "description", label: "Description", shortLabel: "Details" },
  { id: "fabric", label: "Fabric & Material", shortLabel: "Fabric" },
  { id: "coverage", label: "Coverage", shortLabel: "Coverage" },
  { id: "care", label: "Care Instructions", shortLabel: "Care" },
  { id: "sizing", label: "Sizing", shortLabel: "Sizing" },
];

export default function ProductDetail({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [added, setAdded] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const { addItem } = useCart();

  const handleAdd = useCallback(() => {
    addItem({
      id: product.id,
      name: product.name,
      color: product.color,
      colorHex: product.colorHex,
      image: product.image,
      price: product.price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }, [product, addItem]);

  const savings = product.originalPrice - product.price;
  const savingsPct = Math.round((savings / product.originalPrice) * 100);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);

  const otherColors = products.filter((p) => p.id !== product.id);

  return (
    <>
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6 lg:pt-8">
        <ol className="flex items-center gap-2 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">
          <li>
            <Link href="/" className="hover:opacity-100 transition-opacity">Home</Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/#shop" className="hover:opacity-100 transition-opacity">Shop</Link>
          </li>
          <li>/</li>
          <li className="opacity-100 text-[#7a4900]">{product.color}</li>
        </ol>
      </nav>

      {/* Hero — Image + Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 items-start">

          {/* Left — Image (sticky only on desktop) */}
          <div className="lg:sticky lg:top-24">
            <div
              className="relative bg-[#faf9f6] overflow-hidden"
              style={{ aspectRatio: "1/1" }}
            >
              {product.badge && (
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                  <span className="bg-[#ff7c00] text-white text-[7px] sm:text-[8px] tracking-[0.25em] uppercase font-sans font-medium px-2 py-0.5 sm:px-2.5 sm:py-1">
                    {product.badge}
                  </span>
                </div>
              )}
              <Image
                src={product.image}
                alt={`${product.name} in ${product.color}`}
                fill
                priority
                className="object-contain p-6 sm:p-10 lg:p-14"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(122,73,0,0.018) 40px, rgba(122,73,0,0.018) 41px)`,
                }}
              />
            </div>
          </div>

          {/* Right — Info */}
          <div className="flex flex-col gap-5 sm:gap-6">

            {/* Name + color label */}
            <div>
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: product.colorHex }}
                />
                <span className="text-[9px] tracking-[0.3em] uppercase font-sans text-[#7a4900] opacity-50">
                  {product.color}
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-[#7a4900] leading-tight mb-1.5">
                {product.name}
              </h1>
              <p className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase font-sans text-[#7a4900] opacity-40">
                Sun Protection Hood · UPF 50+
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} width="11" height="11" viewBox="0 0 24 24"
                    fill={s <= Math.floor(product.rating) ? "#ff7c00" : "none"}
                    stroke="#ff7c00" strokeWidth="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span className="font-sans text-sm text-[#7a4900] font-medium">{product.rating}</span>
              <span className="font-sans text-xs text-[#7a4900] opacity-40">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="py-4 sm:py-5 border-y border-[#f5f5dc]">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-serif text-3xl sm:text-4xl text-[#7a4900]">{fmt(product.price)}</span>
                <span className="font-sans text-base text-[#7a4900] opacity-35 line-through">{fmt(product.originalPrice)}</span>
                <span className="text-[9px] tracking-[0.15em] uppercase font-sans font-medium text-[#ff7c00] bg-[#fff5ee] px-2 py-0.5">
                  {savingsPct}% off
                </span>
              </div>
              <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40">
                Save {fmt(savings)} · Free delivery included
              </p>
            </div>

            {/* Color Switcher */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[9px] tracking-[0.3em] uppercase font-sans text-[#7a4900] opacity-50">
                  Color — <span className="opacity-100">{product.color}</span>
                </p>
                <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-30">
                  8 Shades
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {products.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.id}`}
                    title={p.color}
                    className="relative group flex-shrink-0"
                  >
                    <span
                      className="block w-8 h-8 rounded-full transition-all duration-200"
                      style={{
                        backgroundColor: p.colorHex,
                        boxShadow:
                          p.id === product.id
                            ? `0 0 0 2px #ffffff, 0 0 0 3.5px #7a4900`
                            : `0 0 0 1px rgba(122,73,0,0.15)`,
                        transform: p.id === product.id ? "scale(1.12)" : "scale(1)",
                      }}
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[9px] tracking-[0.3em] uppercase font-sans text-[#7a4900] opacity-50">Size</p>
                <button
                  onClick={() => setSizeGuideOpen((o) => !o)}
                  className="text-[9px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50 hover:opacity-100 transition-opacity flex items-center gap-1.5 underline underline-offset-2"
                >
                  Size Guide
                  <svg
                    width="10" height="10" viewBox="0 0 12 12" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                    style={{ transform: sizeGuideOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 200ms ease" }}
                  >
                    <polyline points="2 4 6 8 10 4" />
                  </svg>
                </button>
              </div>

              {/* Size buttons */}
              <div className="flex flex-wrap gap-2 mb-3">
                {/* Only one size for this product — show it selected */}
                <button
                  className="flex items-center gap-2 px-4 sm:px-5 py-2.5 border-2 border-[#7a4900] bg-[#7a4900] text-white text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-sans font-medium"
                >
                  {product.sizing.type}
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="1 6 4.5 9.5 11 2.5" />
                  </svg>
                </button>
                <div className="flex items-center px-4 py-2.5 border border-[#f5f5dc] text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50 gap-1.5">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12h2m16 0h2M12 2v2m0 16v2" /><circle cx="12" cy="12" r="4" />
                  </svg>
                  {product.sizing.headCircumference}
                </div>
              </div>

              {/* Size Guide Panel */}
              {sizeGuideOpen && (
                <div
                  className="border border-[#f5f5dc] bg-[#faf9f6] p-4 sm:p-5"
                  style={{ animation: "fadeUp 250ms var(--ease-luxury) both" }}
                >
                  <p className="text-[9px] tracking-[0.25em] uppercase font-sans text-[#7a4900] opacity-40 mb-4">
                    Size Guide
                  </p>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[
                      { label: "Size", value: product.sizing.type },
                      { label: "Head Circumference", value: product.sizing.headCircumference },
                      { label: "Coverage", value: "Full head, face & neck" },
                    ].map(({ label, value }) => (
                      <div key={label} className="text-center p-2.5 bg-white border border-[#f5f5dc]">
                        <p className="font-serif text-sm sm:text-base text-[#7a4900] mb-0.5">{value}</p>
                        <p className="text-[8px] tracking-[0.15em] uppercase font-sans text-[#7a4900] opacity-40">{label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-start gap-2.5 pt-3 border-t border-[#f5f5dc]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7a4900" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-40 flex-shrink-0 mt-0.5">
                      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <p className="font-sans text-xs text-[#7a4900] opacity-60 leading-relaxed">
                      Wrap a soft tape around your head ~2 cm above the eyebrows. The adjustable inner band fits securely across all head shapes.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
              {product.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-4 h-4 border border-[#ff7c00] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="7" height="7" viewBox="0 0 12 12" fill="none" stroke="#ff7c00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="1 6 4.5 9.5 11 2.5" />
                    </svg>
                  </div>
                  <span className="font-sans text-xs text-[#7a4900] opacity-65 leading-relaxed">{h}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                onClick={handleAdd}
                className={`w-full py-4 text-xs tracking-[0.2em] uppercase font-sans font-medium transition-all duration-200 touch-manipulation ${
                  added
                    ? "bg-[#ff7c00] text-white"
                    : "bg-[#7a4900] text-white active:bg-[#ff7c00] hover:bg-[#ff7c00]"
                }`}
              >
                {added ? "Added to Cart ✓" : `Add to Cart — ${fmt(product.price)}`}
              </button>
              <Link
                href="/cart"
                className="w-full py-3.5 border border-[#7a4900] text-[#7a4900] text-xs tracking-[0.2em] uppercase font-sans font-medium text-center hover:bg-[#7a4900] hover:text-white active:bg-[#7a4900] active:text-white transition-all duration-200 touch-manipulation"
              >
                View Cart
              </Link>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {[
                "Free Delivery",
                "Easy Returns",
                "Dermatologist Tested",
                "UPF 50+ Certified",
              ].map((t) => (
                <div key={t} className="flex items-center gap-2 py-2.5 px-3 bg-[#faf9f6] border border-[#f5f5dc]">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#ff7c00] flex-shrink-0" />
                  <span className="text-[9px] tracking-[0.1em] uppercase font-sans text-[#7a4900] opacity-60 leading-tight">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="border-t border-[#f5f5dc]" />
      </div>

      {/* Tabs — Product Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
        {/* Tab bar — scrollable on mobile */}
        <div className="flex gap-0 overflow-x-auto border-b border-[#f5f5dc] mb-6 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex-shrink-0 px-3 sm:px-5 lg:px-6 py-3 sm:py-3.5 text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] uppercase font-sans font-medium transition-all duration-150 border-b-2 -mb-px touch-manipulation ${
                activeTab === t.id
                  ? "border-[#7a4900] text-[#7a4900]"
                  : "border-transparent text-[#7a4900] opacity-40 hover:opacity-70"
              }`}
            >
              <span className="sm:hidden">{t.shortLabel}</span>
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="max-w-3xl" key={activeTab} style={{ animation: "fadeUp 300ms var(--ease-luxury) both" }}>
          {activeTab === "description" && (
            <div className="space-y-5 sm:space-y-6">
              <p className="font-serif text-lg sm:text-xl lg:text-2xl text-[#7a4900] leading-relaxed">
                {product.description}
              </p>
              <div className="grid sm:grid-cols-2 gap-0">
                {product.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b border-[#f5f5dc]">
                    <div className="w-4 h-4 border border-[#7a4900] border-opacity-25 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="7" height="7" viewBox="0 0 12 12" fill="none" stroke="#7a4900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="1 6 4.5 9.5 11 2.5" />
                      </svg>
                    </div>
                    <span className="font-sans text-sm text-[#7a4900] opacity-70 leading-relaxed">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "fabric" && (
            <div>
              <div className="space-y-0 mb-6">
                {[
                  { label: "Material", value: product.fabric.material },
                  { label: "UV Protection", value: product.fabric.upf },
                  { label: "Weight", value: product.fabric.weight },
                ].map(({ label, value }) => (
                  <div key={label} className="py-4 border-b border-[#f5f5dc] grid grid-cols-2 sm:grid-cols-[10rem_1fr] gap-2 items-center">
                    <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#7a4900] opacity-40">{label}</span>
                    <span className="font-sans text-sm text-[#7a4900] font-medium">{value}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 sm:p-5 bg-[#faf9f6] border border-[#f5f5dc]">
                <p className="text-[9px] tracking-[0.25em] uppercase font-sans text-[#7a4900] opacity-40 mb-3 sm:mb-4">Technology</p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {["Moisture-wicking inner lining", "Breathable micro-mesh ventilation", "Cooling technology — feels cold on skin", "Odour resistant fabric", "Anti-slip inner band", "Retains UPF rating through 50+ washes"].map((tech) => (
                    <div key={tech} className="flex items-center gap-2.5">
                      <div className="w-1 h-1 rounded-full bg-[#ff7c00] flex-shrink-0" />
                      <span className="font-sans text-xs text-[#7a4900] opacity-70">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "coverage" && (
            <div>
              <p className="font-sans text-sm text-[#7a4900] opacity-60 leading-relaxed mb-5 sm:mb-6">
                The Suncoat Sun Hood is engineered for total facial and upper body UV defense. Each zone is protected by UPF 50+ certified fabric.
              </p>
              <div>
                {product.coverage.map((zone, i) => (
                  <div key={i} className="flex items-center gap-3 sm:gap-4 py-3.5 sm:py-4 border-b border-[#f5f5dc]">
                    <span className="font-sans text-[10px] tracking-[0.15em] uppercase text-[#7a4900] opacity-25 w-5 flex-shrink-0 text-right">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 h-px bg-[#f5f5dc]" />
                    <span className="font-serif text-base sm:text-lg text-[#7a4900]">{zone}</span>
                    <div className="w-4 h-4 border border-[#ff7c00] flex items-center justify-center flex-shrink-0">
                      <svg width="7" height="7" viewBox="0 0 12 12" fill="none" stroke="#ff7c00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="1 6 4.5 9.5 11 2.5" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "care" && (
            <div>
              <p className="font-sans text-sm text-[#7a4900] opacity-60 leading-relaxed mb-5 sm:mb-6">
                To maintain the UPF 50+ rating and extend the life of your Sun Hood, follow these care instructions carefully.
              </p>
              <div>
                {product.fabric.care.map((instruction, i) => (
                  <div key={i} className="flex items-start gap-3 sm:gap-4 py-3.5 sm:py-4 border-b border-[#f5f5dc]">
                    <span className="font-sans text-[9px] tracking-[0.15em] uppercase text-[#7a4900] opacity-25 w-5 flex-shrink-0 mt-0.5 text-right">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-sm text-[#7a4900] opacity-75 leading-relaxed">{instruction}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 p-4 bg-[#fff8f0] border border-[#ff7c00] border-opacity-20">
                <p className="font-sans text-xs text-[#7a4900] opacity-70 leading-relaxed">
                  <strong className="font-medium opacity-100">Pro tip:</strong> Air drying flat preserves elasticity and the fabric&apos;s cooling properties longer than tumble drying.
                </p>
              </div>
            </div>
          )}

          {activeTab === "sizing" && (
            <div>
              {/* Size chart */}
              <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 mb-6">
                <table className="w-full min-w-[340px] border-collapse">
                  <thead>
                    <tr className="bg-[#faf9f6]">
                      {["Category", "Details", "Notes"].map((h) => (
                        <th key={h} className="py-3 px-4 text-left text-[9px] tracking-[0.2em] uppercase font-sans font-medium text-[#7a4900] opacity-40 border-b border-[#f5f5dc]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { cat: "Size Type", details: product.sizing.type, notes: "One size for all" },
                      { cat: "Head Circumference", details: product.sizing.headCircumference, notes: "Fits most adults" },
                      { cat: "Coverage", details: "Full head, face & neck", notes: "Adjustable inner band" },
                      { cat: "Inner Band", details: "Adjustable", notes: "Anti-slip design" },
                    ].map(({ cat, details, notes }) => (
                      <tr key={cat} className="border-b border-[#f5f5dc] hover:bg-[#faf9f6] transition-colors">
                        <td className="py-3.5 px-4 text-[10px] tracking-[0.15em] uppercase font-sans text-[#7a4900] opacity-50">{cat}</td>
                        <td className="py-3.5 px-4 font-sans text-sm text-[#7a4900] font-medium">{details}</td>
                        <td className="py-3.5 px-4 font-sans text-xs text-[#7a4900] opacity-40">{notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 sm:p-5 bg-[#faf9f6] border border-[#f5f5dc]">
                <p className="text-[9px] tracking-[0.25em] uppercase font-sans text-[#7a4900] opacity-40 mb-3">How to Measure</p>
                <div className="flex flex-wrap gap-4 mb-3">
                  <div className="text-center">
                    <p className="font-serif text-xl sm:text-2xl text-[#7a4900]">52–62</p>
                    <p className="text-[8px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40">cm</p>
                  </div>
                  <div className="w-px bg-[#f5f5dc] self-stretch" />
                  <div className="text-center">
                    <p className="font-serif text-xl sm:text-2xl text-[#7a4900]">20.5–24.4</p>
                    <p className="text-[8px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40">inches</p>
                  </div>
                </div>
                <p className="font-sans text-xs text-[#7a4900] opacity-60 leading-relaxed">
                  Wrap a soft measuring tape around your head at the widest point — approximately 2–3 cm above the eyebrows. If you fall between sizes, the adjustable inner band will accommodate you comfortably.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Colors */}
      <section className="bg-[#faf9f6] py-8 sm:py-12 lg:py-16 border-t border-[#f5f5dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-5 sm:mb-8">
            <div>
              <p className="section-label mb-1.5 sm:mb-2">More Colors</p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#7a4900]">Other Shades</h2>
            </div>
            <Link
              href="/#shop"
              className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50 hover:opacity-100 transition-opacity"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {otherColors.slice(0, 4).map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="group block bg-white border border-[#f5f5dc] hover:border-[#7a4900]/20 transition-colors duration-300"
              >
                <div className="relative bg-[#faf9f6]" style={{ aspectRatio: "1/1" }}>
                  {p.badge && (
                    <div className="absolute top-2 left-2 z-10">
                      <span className="bg-[#ff7c00] text-white text-[7px] tracking-[0.2em] uppercase font-sans px-1.5 py-0.5">
                        {p.badge}
                      </span>
                    </div>
                  )}
                  <Image
                    src={p.image}
                    alt={`${p.name} in ${p.color}`}
                    fill
                    className="object-contain p-4 sm:p-6 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.colorHex }} />
                    <span className="text-[9px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">{p.color}</span>
                  </div>
                  <p className="font-serif text-sm sm:text-base text-[#7a4900]">{p.name}</p>
                  <p className="font-sans text-xs text-[#7a4900] opacity-50 mt-0.5">{fmt(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
