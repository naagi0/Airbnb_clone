"use client";
import { useState } from "react";
import { listing } from "@/data/property";
import { Icon } from "./icons";
import { useFocusTrap } from "@/lib/useFocusTrap";

export default function AmenitiesSection() {
  const [open, setOpen] = useState(false);

  return (
    <div className="pb-6 border-b border-gray-200">
      <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
      <div className="grid grid-cols-2 gap-y-4">
        {listing.amenities.map((a) => (
          <div key={a.name} className={`flex items-center gap-4 ${!a.available ? "text-textMuted" : ""}`}>
            <Icon name={a.icon} className="w-6 h-6" />
            <span className={!a.available ? "line-through" : ""}>{a.name}</span>
          </div>
        ))}
      </div>
      <button
        onClick={() => setOpen(true)}
        className="mt-6 border border-inkDark rounded-lg px-6 py-3 font-medium hover:bg-gray-100 focus-ring"
      >
        Show all {listing.amenitiesTotal} amenities
      </button>

      <AmenitiesModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function AmenitiesModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const containerRef = useFocusTrap(open, onClose);
  if (!open) return null;
  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="All amenities"
      className="fixed inset-0 z-50 bg-white overflow-y-auto"
    >
      <div className="max-w-2xl mx-auto px-6 py-8">
        <button onClick={onClose} className="mb-8 p-2 rounded-full hover:bg-gray-100 focus-ring" aria-label="Close amenities">
          ✕
        </button>
        <h2 className="text-2xl font-semibold mb-6">What this place offers</h2>
        <div className="space-y-4">
          {listing.amenities.map((a) => (
            <div key={a.name} className={`flex items-center gap-4 py-2 border-b border-gray-100 ${!a.available ? "text-textMuted" : ""}`}>
              <Icon name={a.icon} className="w-6 h-6" />
              <span className={!a.available ? "line-through" : ""}>{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
