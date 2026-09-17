"use client";
import { useState } from "react";
import { Star } from "lucide-react";
import { listing } from "@/data/property";

export default function BookingSidebar() {
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const serviceFee = Math.round(listing.price * 0.12);
  const total = listing.price + serviceFee;

  return (
    <aside className="sticky top-28 border border-gray-200 rounded-2xl shadow-lg p-6 w-full">
      <div className="flex items-baseline justify-between mb-4">
        <p>
          <span className="text-xl font-semibold">{listing.currency}{listing.price.toLocaleString("en-IN")}</span>{" "}
          <span className="text-textMuted">for {listing.nights} nights</span>
        </p>
        <p className="flex items-center gap-1 text-sm">
          <Star size={12} fill="currentColor" /> {listing.rating} · <span className="underline">{listing.reviewCount} reviews</span>
        </p>
      </div>

      <div className="border border-gray-400 rounded-xl overflow-hidden mb-4">
        <div className="grid grid-cols-2">
          <div className="p-3 border-r border-b border-gray-400">
            <p className="text-[10px] font-semibold uppercase">Check-in</p>
            <p className="text-sm">10/18/2026</p>
          </div>
          <div className="p-3 border-b border-gray-400">
            <p className="text-[10px] font-semibold uppercase">Checkout</p>
            <p className="text-sm">10/23/2026</p>
          </div>
        </div>
        <div className="p-3">
          <p className="text-[10px] font-semibold uppercase">Guests</p>
          <p className="text-sm">1 guest</p>
        </div>
      </div>

      <button className="w-full bg-brandAccent text-white font-semibold py-3.5 rounded-xl hover:brightness-95 transition focus-ring">
        Reserve
      </button>
      <p className="text-center text-sm text-textMuted mt-3">You won&apos;t be charged yet</p>

      <div className="mt-6 space-y-3 text-sm">
        <button
          onClick={() => setBreakdownOpen((v) => !v)}
          className="flex justify-between w-full underline focus-ring"
        >
          <span>{listing.currency}{listing.price.toLocaleString("en-IN")} x {listing.nights} nights</span>
          <span>{listing.currency}{listing.price.toLocaleString("en-IN")}</span>
        </button>
        {breakdownOpen && (
          <div className="flex justify-between">
            <span className="underline">Airbnb service fee</span>
            <span>{listing.currency}{serviceFee.toLocaleString("en-IN")}</span>
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-semibold">
        <span>Total</span>
        <span>{listing.currency}{total.toLocaleString("en-IN")}</span>
      </div>
    </aside>
  );
}
