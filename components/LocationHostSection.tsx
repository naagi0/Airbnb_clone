"use client";
import { MapPin } from "lucide-react";
import { listing, host } from "@/data/property";

export default function LocationHostSection() {
  return (
    <>
      <div className="pb-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold mb-4">Where you&apos;ll be</h3>
        <p className="mb-4">{listing.location.area}</p>
        <div className="relative h-80 rounded-xl overflow-hidden bg-gradient-to-br from-sky-100 via-emerald-50 to-emerald-100">
          <div className="absolute w-24 h-24 rounded-full bg-emerald-200/60 top-8 left-16" />
          <div className="absolute w-32 h-32 rounded-full bg-emerald-200/50 bottom-10 right-16" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-inkDark text-white rounded-full p-3 shadow-lg">
              <MapPin size={20} fill="white" />
            </div>
          </div>
        </div>
        <p className="text-sm text-textMuted mt-3">Exact location will be provided after booking.</p>
        <h4 className="font-semibold mt-6 mb-2">Neighbourhood highlights</h4>
        <p className="text-sm">{listing.location.highlight}</p>
      </div>

      <div className="pb-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold mb-4">Meet your host</h3>
        <div className="border border-gray-200 rounded-2xl p-8 flex items-center justify-between">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-emerald-800 flex items-center justify-center text-white text-3xl font-semibold mb-3">
              M
            </div>
            <p className="font-semibold text-lg">{host.name}</p>
            <p className="text-textMuted text-sm">Host</p>
          </div>
          <div className="space-y-4 text-center">
            <div>
              <p className="font-semibold">{host.totalReviews}</p>
              <p className="text-xs text-textMuted">Reviews</p>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <p className="font-semibold">{host.rating}★</p>
              <p className="text-xs text-textMuted">Rating</p>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <p className="font-semibold">{host.years}</p>
              <p className="text-xs text-textMuted">Years hosting</p>
            </div>
          </div>
        </div>
        <div className="mt-6 space-y-3 text-sm">
          <p>📍 Born in the {host.bornDecade}</p>
          <p>🎓 Where I went to school: {host.school}</p>
        </div>
        <h4 className="font-semibold mt-6 mb-3">Co-Hosts</h4>
        <div className="grid grid-cols-3 gap-4 max-w-md">
          {host.coHosts.map((c) => (
            <div key={c} className="flex items-center gap-2 text-sm">
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-medium">
                {c[0]}
              </div>
              {c}
            </div>
          ))}
        </div>
        <h4 className="font-semibold mt-6 mb-2">Host details</h4>
        <p className="text-sm">Response rate: {host.responseRate}</p>
        <p className="text-sm mb-4">{host.responseTime}</p>
        <button className="border border-inkDark rounded-lg px-6 py-3 font-medium hover:bg-gray-100 focus-ring">
          Message host
        </button>
      </div>

      <div className="pb-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold mb-6">Things to know</h3>
        <div className="grid grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-medium mb-2">House rules</p>
            {listing.houseRules.map((r) => (
              <p key={r} className="text-textMuted mb-1">{r}</p>
            ))}
            <button className="underline font-medium mt-1 focus-ring">Learn more</button>
          </div>
          <div>
            <p className="font-medium mb-2">Safety & property</p>
            {listing.safety.map((s) => (
              <p key={s} className="text-textMuted mb-1">{s}</p>
            ))}
            <button className="underline font-medium mt-1 focus-ring">Learn more</button>
          </div>
          <div>
            <p className="font-medium mb-2">Cancellation policy</p>
            <p className="text-textMuted mb-1">{listing.cancellationPolicy}</p>
            <button className="underline font-medium mt-1 focus-ring">Learn more</button>
          </div>
        </div>
      </div>
    </>
  );
}
