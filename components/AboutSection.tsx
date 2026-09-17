"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { listing } from "@/data/property";
import { Icon } from "./icons";

export default function AboutSection() {
  const [descExpanded, setDescExpanded] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-xl font-semibold">{listing.propertyType}</h2>
          <p className="text-textMuted mt-1">
            {listing.guests} guests · {listing.bedrooms} bedroom · {listing.beds} bed · {listing.bathrooms} bathroom
          </p>
        </div>
        <div className="w-14 h-14 rounded-full bg-emerald-800 flex items-center justify-center text-white font-semibold text-xl shrink-0">
          M
        </div>
      </div>

      {listing.guestFavourite && (
        <div className="flex items-center justify-between border border-gray-300 rounded-xl px-6 py-5">
          <div className="flex flex-col items-center text-xs font-medium">
            <span>🏵️</span>
            <span>Guest favourite</span>
          </div>
          <p className="text-sm text-center max-w-[55%]">
            One of the most loved homes on Airbnb, according to guests
          </p>
          <div className="text-center">
            <p className="font-semibold">{listing.rating}</p>
            <p className="text-xs">★★★★★</p>
          </div>
          <div className="text-center">
            <p className="font-semibold">{listing.reviewCount}</p>
            <p className="text-xs underline">Reviews</p>
          </div>
        </div>
      )}

      <div className="space-y-6 pb-6 border-b border-gray-200">
        {listing.highlights.map((h) => (
          <div key={h.title} className="flex gap-5">
            <Icon name={h.icon} className="w-7 h-7 shrink-0 mt-1" />
            <div>
              <p className="font-medium">{h.title}</p>
              <p className="text-textMuted text-sm mt-0.5">{h.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="pb-6 border-b border-gray-200">
        <div className="bg-gray-50 rounded-lg p-3 text-sm mb-4 flex items-center justify-between">
          <span>Some info has been automatically translated.</span>
          <button className="underline font-medium shrink-0 ml-4 focus-ring">Show original</button>
        </div>
        <p className={`whitespace-pre-line leading-relaxed ${descExpanded ? "" : "line-clamp-3"}`}>
          {listing.description}
        </p>
        <button
          onClick={() => setDescExpanded((v) => !v)}
          className="mt-3 font-medium underline flex items-center gap-1 focus-ring"
        >
          {descExpanded ? "Show less" : "Show more"} <ChevronRight size={16} />
        </button>
      </div>

      <div className="pb-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold mb-4">Where you&apos;ll sleep</h3>
        <div className="grid grid-cols-2 gap-4">
          {listing.sleeping.map((s) => (
            <div key={s.room} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative h-44">
                <Image src={s.photo} alt={s.room} fill sizes="30vw" className="object-cover" />
              </div>
              <div className="p-4">
                <p className="font-medium">{s.room}</p>
                <p className="text-textMuted text-sm">{s.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
