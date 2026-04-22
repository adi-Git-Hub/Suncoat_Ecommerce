import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import MarqueeTicker from "@/components/MarqueeTicker";
import ScrollReveal from "@/components/ScrollReveal";

const features = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
    ),
    label: "UPF 50+ Protection",
    desc: "Blocks 98% of harmful UV-A and UV-B rays for complete sun defense.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: "Breathable Fabric",
    desc: "Lightweight, moisture-wicking material keeps you cool all day.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    label: "All-Day Comfort",
    desc: "Ergonomic one-size fit that adapts to your lifestyle, indoors or out.",
  },
];

const uspPoints = [
  "Full face, neck & shoulder coverage",
  "Reusable and machine washable",
  "Available in 8 curated tones",
  "Free Size — one style, every shape",
];

const testimonials = [
  { quote: "Finally, a sun hood that doesn't make me look like I'm in a hazmat suit. Gorgeous and effective.", author: "Priya M.", location: "Chennai" },
  { quote: "I wear mine on my morning walks every single day. The cream color goes with everything.", author: "Sunita R.", location: "Jaipur" },
  { quote: "Gifted the lavender one to my mother. She calls it her favourite purchase of the year.", author: "Deepa K.", location: "Bengaluru" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Marquee — light variant between hero and features */}
      <MarqueeTicker variant="light" />

      {/* Features Strip */}
      <section
        className="bg-[#f5f5dc] pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-18"
        id="about"
        style={{ clipPath: "polygon(0 4%, 100% 0, 100% 100%, 0 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#7a4900] divide-opacity-10">
              {features.map((f, i) => (
                <div key={i} className="flex flex-row sm:flex-col gap-4 py-6 sm:py-0 sm:px-8 lg:px-12 first:pt-0 last:pb-0 sm:first:pl-0 sm:last:pr-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 flex items-center justify-center border border-[#7a4900] border-opacity-20 text-[#7a4900]">
                    {f.icon}
                  </div>
                  <div>
                    <p className="font-serif text-lg sm:text-xl text-[#7a4900] mb-1 sm:mb-1.5">{f.label}</p>
                    <p className="font-sans text-sm text-[#7a4900] opacity-60 leading-relaxed font-light">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Product Grid */}
      <ProductGrid />

      {/* Marquee — dark variant between grid and USP */}
      <MarqueeTicker variant="dark" />

      {/* USP Banner */}
      <section
        className="relative bg-[#7a4900] pt-16 pb-14 sm:pt-20 sm:pb-20 lg:pt-28 lg:pb-28 overflow-hidden"
        style={{ clipPath: "polygon(0 3%, 100% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-[#f5f5dc]" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-[#f5f5dc]" />
          <div className="absolute top-8 left-0 w-full h-px bg-[#f5f5dc]" />
          <div className="absolute bottom-8 left-0 w-full h-px bg-[#f5f5dc]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <ScrollReveal delay={0}>
              <p className="text-[10px] tracking-[0.4em] uppercase font-sans font-medium text-white opacity-50 mb-4 sm:mb-5">
                Why Suncoat
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-5 sm:mb-8">
                Protection<br />
                <em className="not-italic text-[#ff7c00]">without</em><br />
                compromise.
              </h2>
              <p className="font-sans text-sm text-white opacity-60 leading-relaxed font-light max-w-sm">
                Engineered for those who refuse to choose between sun safety and style. Suncoat delivers dermatologist-approved protection in a design you&apos;ll actually want to wear.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="grid grid-cols-1 gap-px bg-white bg-opacity-10">
                {uspPoints.map((point, i) => (
                  <div key={i} className="bg-[#7a4900] px-5 sm:px-6 py-4 sm:py-5 flex items-center gap-3 sm:gap-4">
                    <div className="w-5 h-5 border border-[#ff7c00] flex items-center justify-center flex-shrink-0">
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#ff7c00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="1 6 4.5 9.5 11 2.5" />
                      </svg>
                    </div>
                    <p className="font-sans text-sm text-white opacity-80">{point}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-y border-[#f5f5dc]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <ScrollReveal>
            <p className="section-label mb-6 sm:mb-10 text-center">What customers say</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-10">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="flex flex-col gap-4 px-5 py-5 sm:px-6 sm:py-6 border border-[#e8e4dc] hover:border-[#7a4900]/20 transition-colors duration-300 h-full">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((s) => (
                      <svg key={s} width="10" height="10" viewBox="0 0 24 24" fill="#ff7c00" stroke="none">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="font-serif text-base sm:text-lg text-[#7a4900] leading-snug italic flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div>
                    <p className="font-sans text-sm font-medium text-[#7a4900]">{t.author}</p>
                    <p className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40">{t.location}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#faf9f6] py-14 sm:py-20 text-center px-5">
        <div className="max-w-xl mx-auto">
          <ScrollReveal>
            <p className="section-label mb-3 sm:mb-4">Limited Colors Available</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#7a4900] mb-4 sm:mb-6">
              Ready to step out protected?
            </h2>
            <p className="font-sans text-sm text-[#7a4900] opacity-60 leading-relaxed font-light mb-8 sm:mb-10">
              Join thousands who have already made the switch to smarter sun protection. Free delivery on every order.
            </p>
            <a href="#shop" className="btn-primary inline-flex">
              Shop Now — &#8377;1,299
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
