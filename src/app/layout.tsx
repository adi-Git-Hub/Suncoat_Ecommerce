import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Suncoat — Shield Yourself in Style",
  description:
    "Premium sun protection hoods and face covers. Engineered for all-day UV defense with breathable, lightweight fabric. Available in 8 colors.",
  keywords: "sun protection, face cover, UV protection, sun hood, suncoat",
  openGraph: {
    title: "Suncoat — Shield Yourself in Style",
    description: "Premium UV protection hoods. Breathable. Stylish. Effective.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1 page-enter">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
