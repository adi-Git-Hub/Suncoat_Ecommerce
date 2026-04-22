import ProductCard from "./ProductCard";
import ScrollReveal from "./ScrollReveal";
import { products } from "@/data/products";

export default function ProductGrid() {
  return (
    <section
      id="shop"
      className="bg-white py-14 sm:py-20 lg:py-32"
      style={{
        backgroundImage: `repeating-linear-gradient(
          -45deg,
          transparent,
          transparent 40px,
          rgba(122, 73, 0, 0.018) 40px,
          rgba(122, 73, 0, 0.018) 41px
        )`,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-14">
            <div>
              <p className="section-label mb-2 sm:mb-3">Collection</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-6xl text-[#7a4900]">Our Collection</h2>
            </div>
            <div className="flex items-center gap-3 sm:gap-6">
              <div className="flex items-center gap-1.5">
                {products.slice(0, 5).map((p) => (
                  <span key={p.id} className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white shadow-sm ring-1 ring-[#e8e4dc]" style={{ backgroundColor: p.colorHex }} title={p.color} />
                ))}
                <span className="text-[9px] sm:text-[10px] font-sans text-[#7a4900] opacity-50 tracking-wide ml-1">+3</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-[#f5f5dc]" />
              <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">8 Styles</p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {products.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 70}>
              <ProductCard {...product} />
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-6 sm:pt-8 border-t border-[#f5f5dc]">
          <p className="text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40">
            Free Size · Free Delivery · Easy Returns
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#ff7c00]" />
            <span className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">In Stock</span>
          </div>
        </div>
      </div>
    </section>
  );
}
