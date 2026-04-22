"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const images = [
  { src: "/images/suncoat-1.png", alt: "Suncoat Sun Hood in Lavender" },
  { src: "/images/suncoat-2.png", alt: "Suncoat Sun Hood in Sky Blue" },
  { src: "/images/suncoat-3.png", alt: "Suncoat Sun Hood in Light Gray" },
  { src: "/images/suncoat-4.png", alt: "Suncoat Sun Hood in Taupe" },
  { src: "/images/suncoat-5.png", alt: "Suncoat Sun Hood in Cream" },
  { src: "/images/suncoat-6.png", alt: "Suncoat Sun Hood in Peach" },
  { src: "/images/suncoat-7.png", alt: "Suncoat Sun Hood in Ivory" },
  { src: "/images/suncoat-8.png", alt: "Suncoat Sun Hood in Blush Pink" },
];

const DURATION = 600;
const INTERVAL = 3200;

const anim = (delay: number) => ({
  animation: `fadeUp 700ms var(--ease-luxury) ${delay}ms both`,
});

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => { setMounted(true); }, []);

  const goTo = (next: number) => {
    if (animating || next === current) return;
    setPrev(current);
    setCurrent(next);
    setAnimating(true);
    setTimeout(() => { setPrev(null); setAnimating(false); }, DURATION);
  };

  const goNext = () => goTo((current + 1) % images.length);

  useEffect(() => {
    timerRef.current = setInterval(goNext, INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, animating]);

  const hidden = { opacity: 0 };

  return (
    <section className="relative bg-white overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#7a4900 1px, transparent 1px), linear-gradient(90deg, #7a4900 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">

        {/* ── MOBILE layout ── */}
        <div className="flex flex-col lg:hidden pt-8 pb-10">

          {/* Label */}
          <div className="flex items-center gap-3 mb-5" style={mounted ? anim(0) : hidden}>
            <div className="h-px bg-[#ff7c00] max-w-[24px]" style={mounted ? { animation: "drawLine 500ms var(--ease-luxury) 0ms both" } : { width: 0 }} />
            <span className="text-[10px] tracking-[0.35em] uppercase font-sans font-medium text-[#7a4900] opacity-60">
              UPF 50+ Protection
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-[2.6rem] sm:text-5xl text-[#7a4900] leading-[1.05] mb-4" style={mounted ? anim(80) : hidden}>
            Shield Yourself<br />
            <em className="not-italic opacity-40">in Style.</em>
          </h1>

          {/* Slideshow */}
          <div className="relative flex justify-center items-center my-6" style={mounted ? anim(140) : hidden}>
            <div className="absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full bg-[#f5f5dc] opacity-60" />
            <div className="absolute top-4 right-[10%] w-2.5 h-2.5 rounded-full bg-[#ff7c00]" />
            <div className="relative z-10 w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] overflow-hidden">
              {prev !== null && (
                <div key={`prev-${prev}`} className="absolute inset-0"
                  style={{ animation: `slideOutLeft ${DURATION}ms cubic-bezier(0.4,0,0.2,1) forwards` }}>
                  <Image src={images[prev].src} alt={images[prev].alt} fill className="object-contain drop-shadow-xl" sizes="300px" />
                </div>
              )}
              <div key={`curr-${current}`} className="absolute inset-0"
                style={{ animation: animating ? `slideInRight ${DURATION}ms cubic-bezier(0.4,0,0.2,1) forwards` : "none", opacity: animating ? undefined : 1 }}>
                <Image src={images[current].src} alt={images[current].alt} fill className="object-contain drop-shadow-xl" priority sizes="300px" />
              </div>
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 items-center">
              {images.map((_, i) => (
                <button key={i} onClick={() => goTo(i)} aria-label={`Color ${i + 1}`} className="p-1">
                  <span className="block rounded-full transition-all duration-300" style={{ width: i === current ? "18px" : "5px", height: "5px", backgroundColor: i === current ? "#ff7c00" : "#7a4900", opacity: i === current ? 1 : 0.25 }} />
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="font-sans text-sm text-[#7a4900] opacity-60 leading-relaxed font-light mb-6 mt-4" style={mounted ? anim(280) : hidden}>
            Full-coverage sun protection designed for modern living. Breathable UPF 50+ fabric that shields your face, neck, and shoulders.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8" style={mounted ? anim(380) : hidden}>
            <Link href="#shop" className="btn-primary text-center justify-center">Shop Collection</Link>
            <Link href="#about" className="btn-outline text-center justify-center">Learn More</Link>
          </div>

          {/* Trust signals */}
          <div className="flex items-center gap-6 pt-5 border-t border-[#f5f5dc]" style={mounted ? anim(480) : hidden}>
            <div>
              <p className="font-serif text-xl text-[#7a4900]">50+</p>
              <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">UPF</p>
            </div>
            <div className="w-px h-7 bg-[#f5f5dc]" />
            <div>
              <p className="font-serif text-xl text-[#7a4900]">8</p>
              <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">Colors</p>
            </div>
            <div className="w-px h-7 bg-[#f5f5dc]" />
            <div>
              <p className="font-serif text-xl text-[#7a4900]">4.8★</p>
              <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">Rating</p>
            </div>
          </div>
        </div>

        {/* ── DESKTOP layout ── */}
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-0 items-center min-h-[90vh]">

          {/* Left: Text */}
          <div className="flex flex-col gap-8 pr-16">
            <div className="flex items-center gap-3" style={mounted ? anim(0) : hidden}>
              <div className="h-px bg-[#ff7c00] max-w-[32px]" style={mounted ? { animation: "drawLine 600ms var(--ease-luxury) 0ms both" } : { width: 0 }} />
              <span className="text-[10px] tracking-[0.4em] uppercase font-sans font-medium text-[#7a4900] opacity-60">
                UPF 50+ Protection
              </span>
            </div>

            <h1 className="font-serif text-7xl xl:text-8xl text-[#7a4900] leading-[1.0]">
              <span className="block" style={mounted ? anim(100) : hidden}>Shield</span>
              <span className="block opacity-40" style={mounted ? anim(200) : hidden}>Yourself</span>
              <span className="block" style={mounted ? anim(280) : hidden}>in Style.</span>
            </h1>

            <p className="font-sans text-base text-[#7a4900] opacity-60 max-w-sm leading-relaxed font-light" style={mounted ? anim(400) : hidden}>
              Full-coverage sun protection designed for modern living. Breathable UPF 50+ fabric that shields your face, neck, and shoulders — all day, every day.
            </p>

            <div className="flex gap-4" style={mounted ? anim(550) : hidden}>
              <Link href="#shop" className="btn-primary">Shop Collection</Link>
              <Link href="#about" className="btn-outline">Learn More</Link>
            </div>

            <div className="flex items-center gap-8 pt-4 border-t border-[#f5f5dc]" style={mounted ? anim(700) : hidden}>
              <div>
                <p className="font-serif text-2xl text-[#7a4900]">50+</p>
                <p className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">UPF Rating</p>
              </div>
              <div className="w-px h-8 bg-[#f5f5dc]" />
              <div>
                <p className="font-serif text-2xl text-[#7a4900]">8</p>
                <p className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">Colors</p>
              </div>
              <div className="w-px h-8 bg-[#f5f5dc]" />
              <div>
                <p className="font-serif text-2xl text-[#7a4900]">4.8★</p>
                <p className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">Rating</p>
              </div>
            </div>
          </div>

          {/* Right: Slideshow */}
          <div className="relative flex items-center justify-end" style={mounted ? anim(150) : hidden}>
            <div className="absolute w-[500px] h-[500px] rounded-full bg-[#f5f5dc] opacity-50" />
            <div className="absolute top-8 right-16 w-3 h-3 rounded-full bg-[#ff7c00]" />
            <div className="absolute bottom-16 left-8 w-2 h-2 rounded-full bg-[#7a4900] opacity-30" />

            <div className="relative z-10 w-[480px] h-[480px] overflow-hidden">
              {prev !== null && (
                <div key={`prev-${prev}`} className="absolute inset-0"
                  style={{ animation: `slideOutLeft ${DURATION}ms cubic-bezier(0.4,0,0.2,1) forwards` }}>
                  <Image src={images[prev].src} alt={images[prev].alt} fill className="object-contain drop-shadow-2xl" sizes="480px" />
                </div>
              )}
              <div key={`curr-${current}`} className="absolute inset-0"
                style={{ animation: animating ? `slideInRight ${DURATION}ms cubic-bezier(0.4,0,0.2,1) forwards` : "none", opacity: animating ? undefined : 1 }}>
                <Image src={images[current].src} alt={images[current].alt} fill className="object-contain drop-shadow-2xl" priority sizes="480px" />
              </div>
            </div>

            <div className="absolute bottom-0 right-4 flex gap-1.5 items-center">
              {images.map((_, i) => (
                <button key={i} onClick={() => goTo(i)} aria-label={`Color ${i + 1}`}>
                  <span className="block rounded-full transition-all duration-300" style={{ width: i === current ? "20px" : "6px", height: "6px", backgroundColor: i === current ? "#ff7c00" : "#7a4900", opacity: i === current ? 1 : 0.25 }} />
                </button>
              ))}
            </div>

            <div className="absolute bottom-8 -left-4 bg-white border border-[#f5f5dc] px-5 py-3 shadow-lg">
              <p className="text-[9px] tracking-[0.3em] uppercase font-sans text-[#7a4900] opacity-50 mb-0.5">Free Size</p>
              <p className="font-serif text-lg text-[#7a4900]">One fits all</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideOutLeft {
          from { transform: translateX(0);     opacity: 1; }
          to   { transform: translateX(-80px); opacity: 0; }
        }
        @keyframes slideInRight {
          from { transform: translateX(80px); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </section>
  );
}
