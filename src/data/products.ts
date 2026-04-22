export interface Product {
  id: number;
  name: string;
  color: string;
  colorHex: string;
  image: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  badge?: string;
  fabric: {
    material: string;
    upf: string;
    weight: string;
    care: string[];
  };
  features: string[];
  coverage: string[];
  sizing: {
    type: string;
    headCircumference: string;
    fits: string;
  };
  description: string;
  highlights: string[];
}

const fabric = {
  material: "90% Polyester · 10% Spandex",
  upf: "UPF 50+ Certified",
  weight: "Lightweight — 180 GSM",
  care: [
    "Machine wash cold, gentle cycle",
    "Do not bleach or use fabric softener",
    "Tumble dry low or air dry flat",
    "Do not iron directly on fabric",
    "Retains UPF rating through 50+ washes",
  ],
};

const features = [
  "Full face, neck & shoulder coverage",
  "Integrated face mask with adjustable drape",
  "Moisture-wicking inner lining",
  "Breathable micro-mesh ventilation",
  "Anti-slip inner band keeps hood in place",
  "Foldable for compact storage",
];

const coverage = [
  "Face & cheeks",
  "Nose & chin (with mask panel)",
  "Neck & nape",
  "Shoulders & upper back",
  "Ears & hairline",
];

const sizing = {
  type: "Free Size",
  headCircumference: "52–62 cm",
  fits: "Fits most adult head sizes",
};

const highlights = [
  "Blocks 98% of UV-A & UV-B rays",
  "Dermatologist tested & recommended",
  "Cooling technology — feels cold on skin",
  "Odour resistant fabric",
  "Available in 8 curated tones",
];

export const products: Product[] = [
  {
    id: 1,
    name: "Suncoat Sun Hood",
    color: "Lavender",
    colorHex: "#c9b3d0",
    image: "/images/suncoat-1.png",
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 120,
    badge: "Popular",
    fabric,
    features,
    coverage,
    sizing,
    description:
      "A soft, dusty lavender that pairs beautifully with everyday summer wear. The Lavender Sun Hood offers the same full UPF 50+ protection in a colour that feels both calming and elegant — ideal for morning walks, outdoor errands, and beach days.",
    highlights,
  },
  {
    id: 2,
    name: "Suncoat Sun Hood",
    color: "Sky Blue",
    colorHex: "#a8cfe0",
    image: "/images/suncoat-2.png",
    price: 1299,
    originalPrice: 1799,
    rating: 4.9,
    reviews: 98,
    badge: "Best Seller",
    fabric,
    features,
    coverage,
    sizing,
    description:
      "Cool, crisp sky blue — the colour of clear skies and breezy afternoons. A firm favourite among outdoor enthusiasts, this shade lifts your mood as it lifts your sun protection game.",
    highlights,
  },
  {
    id: 3,
    name: "Suncoat Sun Hood",
    color: "Light Gray",
    colorHex: "#c8c8c8",
    image: "/images/suncoat-3.png",
    price: 1299,
    originalPrice: 1799,
    rating: 4.7,
    reviews: 145,
    fabric,
    features,
    coverage,
    sizing,
    description:
      "A clean, neutral light gray that goes with everything. Versatile and understated, this is the go-to choice for those who want maximum protection without drawing attention.",
    highlights,
  },
  {
    id: 4,
    name: "Suncoat Sun Hood",
    color: "Taupe",
    colorHex: "#b8a898",
    image: "/images/suncoat-4.png",
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 89,
    fabric,
    features,
    coverage,
    sizing,
    description:
      "Warm, earthy taupe — a sophisticated neutral that complements both casual and semi-formal outdoor looks. Perfect for daily commutes, garden work, and weekend travel.",
    highlights,
  },
  {
    id: 5,
    name: "Suncoat Sun Hood",
    color: "Cream",
    colorHex: "#f0ece0",
    image: "/images/suncoat-5.png",
    price: 1299,
    originalPrice: 1799,
    rating: 4.9,
    reviews: 203,
    badge: "Top Rated",
    fabric,
    features,
    coverage,
    sizing,
    description:
      "Our most popular shade. The Cream Sun Hood feels luxuriously soft against the skin and pairs effortlessly with any outfit. Clean, timeless, and universally flattering.",
    highlights,
  },
  {
    id: 6,
    name: "Suncoat Sun Hood",
    color: "Peach",
    colorHex: "#e8c4a8",
    image: "/images/suncoat-6.png",
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 76,
    fabric,
    features,
    coverage,
    sizing,
    description:
      "A warm, skin-flattering peach that blends naturally with fair to medium skin tones. Soft and feminine, it's a beloved choice for those wanting a barely-there, natural look.",
    highlights,
  },
  {
    id: 7,
    name: "Suncoat Sun Hood",
    color: "Ivory",
    colorHex: "#f5f0e8",
    image: "/images/suncoat-7.png",
    price: 1299,
    originalPrice: 1799,
    rating: 4.7,
    reviews: 134,
    fabric,
    features,
    coverage,
    sizing,
    description:
      "Pure, off-white ivory — a classic that never goes out of style. Lightweight and clean, the Ivory Sun Hood is perfect for those who prefer a crisp, minimal aesthetic.",
    highlights,
  },
  {
    id: 8,
    name: "Suncoat Sun Hood",
    color: "Blush Pink",
    colorHex: "#e8c0c0",
    image: "/images/suncoat-8.png",
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 112,
    badge: "New",
    fabric,
    features,
    coverage,
    sizing,
    description:
      "A delicate, rose-tinted blush that adds a touch of warmth and femininity to your sun protection routine. Soft enough to feel effortless, bold enough to stand out.",
    highlights,
  },
];

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
