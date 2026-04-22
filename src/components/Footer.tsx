import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#f5f5dc] relative overflow-hidden" id="contact">
      {/* Watermark wordmark */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-10px",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(60px, 12vw, 140px)",
          fontWeight: 300,
          letterSpacing: "0.12em",
          color: "#7a4900",
          opacity: 0.06,
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          lineHeight: 1,
        }}
      >
        SUNCOAT
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">

        {/* Top grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">

          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1 flex flex-col gap-4">
            <div className="pl-3 border-l-2 border-[#ff7c00]">
              <p className="font-serif text-2xl sm:text-3xl text-[#7a4900] tracking-[0.1em]">SUNCOAT</p>
              <p className="text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.35em] uppercase font-sans text-[#7a4900] opacity-50 mt-0.5">
                Sun Protection
              </p>
            </div>
            <p className="font-sans text-sm text-[#7a4900] opacity-60 leading-relaxed font-light max-w-[220px]">
              Premium UV protection designed for modern living. Shield. Style. Sustain.
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-3.5 h-3.5 rounded-full bg-[#ff7c00] opacity-80" />
              <span className="text-[10px] tracking-[0.25em] uppercase font-sans text-[#7a4900] opacity-50">UPF 50+</span>
            </div>
          </div>

          {/* Shop */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <p className="text-[10px] tracking-[0.3em] sm:tracking-[0.35em] uppercase font-sans font-medium text-[#7a4900] opacity-50">Shop</p>
            <nav className="flex flex-col gap-2.5 sm:gap-3">
              {["All Colors", "New Arrivals", "Best Sellers", "Gift Cards"].map((item) => (
                <Link key={item} href="#" className="text-sm font-sans text-[#7a4900] opacity-70 hover:opacity-100 transition-opacity duration-150">
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Help */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <p className="text-[10px] tracking-[0.3em] sm:tracking-[0.35em] uppercase font-sans font-medium text-[#7a4900] opacity-50">Help</p>
            <nav className="flex flex-col gap-2.5 sm:gap-3">
              {["Shipping Policy", "Return Policy", "Size Guide", "FAQs", "Contact Us"].map((item) => (
                <Link key={item} href="#" className="text-sm font-sans text-[#7a4900] opacity-70 hover:opacity-100 transition-opacity duration-150">
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Follow */}
          <div className="flex flex-col gap-3 sm:gap-4 col-span-2 sm:col-span-1">
            <p className="text-[10px] tracking-[0.3em] sm:tracking-[0.35em] uppercase font-sans font-medium text-[#7a4900] opacity-50">Follow Us</p>
            <nav className="flex flex-col gap-2.5 sm:gap-3">
              {["Instagram", "Facebook", "Pinterest", "YouTube"].map((item) => (
                <Link key={item} href="#" className="text-sm font-sans text-[#7a4900] opacity-70 hover:opacity-100 transition-opacity duration-150 flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-3 h-px bg-[#ff7c00] transition-all duration-200" />
                  {item}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-[#7a4900] border-opacity-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40">
            &copy; {new Date().getFullYear()} Suncoat. All rights reserved.
          </p>
          <div className="flex items-center gap-5 sm:gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <Link key={item} href="#" className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40 hover:opacity-80 transition-opacity">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
