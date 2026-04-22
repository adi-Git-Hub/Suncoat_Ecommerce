"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useCallback, useEffect } from "react";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  id: number;
  name: string;
  color: string;
  colorHex: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
}

export default function ProductCard({
  id,
  name,
  color,
  colorHex,
  image,
  price,
  rating,
  reviews,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  const { addItem } = useCart();
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const isHoverCapable = useRef(false);

  useEffect(() => {
    isHoverCapable.current = window.matchMedia("(hover: hover)").matches;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 22;
    const rotateX = -((y / rect.height) - 0.5) * 18;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() =>
      setTilt({ rotateX, rotateY, glowX: (x / rect.width) * 100, glowY: (y / rect.height) * 100, active: true })
    );
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  }, []);

  const handleTouchStart = useCallback(() => {
    setTilt((t) => ({ ...t, active: true, rotateX: -3, rotateY: 4 }));
    setTimeout(() => setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false }), 400);
  }, []);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({ id, name, color, colorHex, image, price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

  const showOverlay = isHoverCapable.current && tilt.active;

  return (
    <div style={{ perspective: "900px" }}>
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        className="relative bg-white border border-[#f5f5dc] flex flex-col select-none"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(${tilt.active ? "10px" : "0"}) scale(${tilt.active ? 1.02 : 1})`,
          transition: tilt.active
            ? "transform 80ms linear, box-shadow 120ms ease"
            : "transform 500ms cubic-bezier(0.23,1,0.32,1), box-shadow 500ms cubic-bezier(0.23,1,0.32,1)",
          boxShadow: tilt.active
            ? `${-tilt.rotateY * 0.7}px ${tilt.rotateX * 0.7}px 28px rgba(122,73,0,0.12), 0 18px 44px rgba(122,73,0,0.10)`
            : "0 2px 8px rgba(122,73,0,0.06)",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {/* Gloss shine */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden"
          style={{
            background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.05) 55%, transparent 70%)`,
            opacity: tilt.active ? 1 : 0,
            transition: "opacity 300ms ease",
          }}
        />
        {/* Rim light */}
        <div className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 40%)",
            opacity: tilt.active ? 0.8 : 0,
            transition: "opacity 300ms ease",
          }}
        />

        {/* Image */}
        <div className="relative bg-[#faf9f6] overflow-hidden" style={{ aspectRatio: "1/1", transform: "translateZ(6px)", transformStyle: "preserve-3d" }}>
          <Image
            src={image}
            alt={`${name} in ${color}`}
            fill
            className="object-contain p-4 sm:p-6"
            style={{ transition: "transform 500ms cubic-bezier(0.23,1,0.32,1)", transform: tilt.active ? "scale(1.06)" : "scale(1)" }}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          />

          {/* Quick View overlay — desktop hover only */}
          <Link
            href={`/product/${id}`}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center"
            tabIndex={showOverlay ? 0 : -1}
            style={{
              background: "rgba(122,73,0,0.72)",
              opacity: showOverlay ? 1 : 0,
              transition: "opacity 250ms ease",
              pointerEvents: showOverlay ? "auto" : "none",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span style={{
              fontFamily: "var(--font-jost), system-ui, sans-serif",
              fontSize: "9px",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#ffffff",
              transform: showOverlay ? "translateY(0)" : "translateY(8px)",
              transition: "transform 300ms var(--ease-luxury)",
            }}>
              Quick View
            </span>
            <div style={{ width: "24px", height: "1px", background: "rgba(255,255,255,0.4)", marginTop: "8px" }} />
          </Link>

          <div className="absolute top-2.5 left-2.5 z-30">
            <span className="bg-white text-[#7a4900] text-[8px] sm:text-[9px] tracking-[0.2em] uppercase font-sans font-medium px-2 py-0.5 sm:px-2.5 sm:py-1 border border-[#f5f5dc]">
              Free Size
            </span>
          </div>
          <div className="absolute top-2.5 right-2.5 z-30">
            <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 border-white shadow-sm block" style={{ backgroundColor: colorHex }} title={color} />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4 sm:p-5 gap-2.5 sm:gap-3" style={{ transform: "translateZ(4px)" }}>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: colorHex }} />
            <span className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase font-sans text-[#7a4900] opacity-50">{color}</span>
          </div>

          <h3 className="font-serif text-lg sm:text-xl text-[#7a4900] leading-tight">{name}</h3>

          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} width="9" height="9" viewBox="0 0 24 24"
                  fill={star <= Math.floor(rating) ? "#ff7c00" : "none"} stroke="#ff7c00" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <span className="text-[9px] sm:text-[10px] font-sans text-[#7a4900] opacity-50">{rating} ({reviews})</span>
          </div>

          <div className="flex-1" />

          <div className="flex items-center justify-between pt-3 border-t border-[#f5f5dc]">
            <div>
              <p className="font-serif text-xl sm:text-2xl text-[#7a4900]">{formattedPrice}</p>
              <p className="text-[8px] sm:text-[9px] tracking-[0.15em] uppercase font-sans text-[#7a4900] opacity-40">Free delivery</p>
            </div>
            <button
              onClick={handleAdd}
              className={`text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase font-sans font-medium px-3 sm:px-4 py-2 sm:py-2.5 transition-all duration-200 touch-manipulation ${
                added ? "bg-[#ff7c00] text-white" : "bg-[#7a4900] text-white active:bg-[#ff7c00]"
              }`}
            >
              {added ? "Added!" : "Add to Cart"}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
