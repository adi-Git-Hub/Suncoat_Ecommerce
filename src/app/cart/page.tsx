"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { items, totalCount, totalPrice, removeItem, updateQty, clearCart } = useCart();

  const formatted = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-5 text-center">
        <div className="w-16 h-16 border border-[#f5f5dc] flex items-center justify-center text-[#7a4900] opacity-40">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
        </div>
        <div>
          <p className="font-serif text-2xl sm:text-3xl text-[#7a4900] mb-2">Your cart is empty</p>
          <p className="font-sans text-sm text-[#7a4900] opacity-50">Add a Suncoat to get started.</p>
        </div>
        <Link href="/#shop" className="btn-primary mt-2">Browse Collection</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">

        {/* Header */}
        <div className="flex items-end justify-between mb-8 sm:mb-12 pb-6 border-b border-[#f5f5dc]">
          <div>
            <p className="section-label mb-1">Review</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#7a4900]">Your Cart</h1>
          </div>
          <span className="font-sans text-sm text-[#7a4900] opacity-50">{totalCount} item{totalCount !== 1 ? "s" : ""}</span>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-start">

          {/* Items list */}
          <div className="flex flex-col divide-y divide-[#f5f5dc]">
            {items.map((item) => (
              <div key={`${item.id}-${item.color}`} className="flex gap-4 sm:gap-6 py-5 sm:py-6">

                {/* Image */}
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 bg-[#faf9f6] flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-contain p-2 sm:p-3" sizes="112px" />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col gap-2 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-serif text-lg sm:text-xl text-[#7a4900] leading-tight">{item.name}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.colorHex }} />
                        <span className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-50">{item.color}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.color)}
                      className="text-[#7a4900] opacity-30 hover:opacity-70 transition-opacity p-1 flex-shrink-0"
                      aria-label="Remove item"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    {/* Qty stepper */}
                    <div className="flex items-center border border-[#f5f5dc]">
                      <button
                        onClick={() => updateQty(item.id, item.color, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-[#7a4900] hover:bg-[#f5f5dc] transition-colors text-lg leading-none"
                        aria-label="Decrease"
                      >−</button>
                      <span className="w-8 h-8 flex items-center justify-center font-sans text-sm text-[#7a4900] border-x border-[#f5f5dc]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.color, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-[#7a4900] hover:bg-[#f5f5dc] transition-colors text-lg leading-none"
                        aria-label="Increase"
                      >+</button>
                    </div>

                    <p className="font-serif text-xl text-[#7a4900]">{formatted(item.price * item.quantity)}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear cart */}
            <div className="pt-4">
              <button onClick={clearCart} className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40 hover:opacity-80 transition-opacity hover:text-[#ff7c00] hover:opacity-100">
                Clear cart
              </button>
            </div>
          </div>

          {/* Order summary */}
          <div className="bg-[#faf9f6] border border-[#f5f5dc] p-6 sm:p-8 sticky top-24">
            <h2 className="font-serif text-2xl text-[#7a4900] mb-6">Order Summary</h2>

            <div className="flex flex-col gap-3 text-sm font-sans text-[#7a4900] mb-6">
              <div className="flex justify-between">
                <span className="opacity-60">Subtotal</span>
                <span>{formatted(totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Delivery</span>
                <span className="text-[#ff7c00] font-medium">Free</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-[#f5f5dc]">
                <span className="font-medium">Total</span>
                <span className="font-serif text-2xl">{formatted(totalPrice)}</span>
              </div>
            </div>

            <button className="btn-primary w-full justify-center mb-3">
              Proceed to Checkout
            </button>
            <Link href="/#shop" className="block text-center text-[10px] tracking-[0.2em] uppercase font-sans text-[#7a4900] opacity-40 hover:opacity-80 transition-opacity mt-3">
              Continue Shopping
            </Link>

            {/* Trust badges */}
            <div className="mt-6 pt-5 border-t border-[#f5f5dc] flex flex-col gap-2">
              {["Free delivery on all orders", "Easy 7-day returns", "Secure checkout"].map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#ff7c00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="1 6 4.5 9.5 11 2.5" />
                  </svg>
                  <span className="text-[11px] font-sans text-[#7a4900] opacity-50">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
