"use client";
import { useState } from "react";
import { Star } from "lucide-react";
import { listing, reviews, Review } from "@/data/property";
import { useFocusTrap } from "@/lib/useFocusTrap";
import Calendar from "./Calendar";

function ReviewCard({
  review,
  clampable = false,
}: {
  review: Review;
  clampable?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const long = clampable && review.text.length > 180;
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-11 h-11 rounded-full bg-gray-300 flex items-center justify-center font-medium">
          {review.author[0]}
        </div>
        <div>
          <p className="font-medium text-sm">{review.author}</p>
          <p className="text-textMuted text-xs">{review.tenure}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 text-xs mb-1">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} size={10} fill="currentColor" />
        ))}
        <span className="text-textMuted">· {review.timeAgo}</span>
      </div>
      <p className={`text-sm leading-relaxed ${long && !expanded ? "line-clamp-3" : ""}`}>{review.text}</p>
      {long && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="underline text-sm font-medium mt-1 focus-ring"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

export default function ReviewsSection() {
  const [allOpen, setAllOpen] = useState(false);

  return (
    <div className="pb-6 border-b border-gray-200">
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="text-2xl">🍃</span>
        <span className="text-4xl font-semibold">{listing.rating}</span>
        <span className="text-2xl">🍃</span>
      </div>
      <p className="text-center font-semibold text-lg">Guest favourite</p>
      <p className="text-center text-textMuted text-sm max-w-md mx-auto mt-1">
        This home is a guest favourite based on ratings, reviews and reliability
      </p>
      <p className="text-center underline text-sm mt-1">
        <button className="focus-ring">How reviews work</button>
      </p>

      <div className="grid grid-cols-2 gap-x-12 gap-y-6 mt-8 max-w-xl mx-auto">
        {Object.entries(listing.categoryBreakdown).map(([key, val]) => (
          <div key={key}>
            <div className="flex justify-between text-sm mb-1 capitalize">
              <span>{key.replace(/([A-Z])/g, " $1")}</span>
              <span>{val}</span>
            </div>
            <div className="h-1 bg-gray-200 rounded-full">
              <div className="h-1 bg-inkDark rounded-full" style={{ width: `${(val / 5) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mt-8">
        {listing.reviewTags.map((t) => (
          <span key={t.label} className="border border-gray-300 rounded-full px-4 py-2 text-sm">
            {t.label} ({t.count})
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-10 gap-y-8 mt-8">
        {reviews.map((r) => (
          <ReviewCard key={r.author} review={r} clampable />
        ))}
      </div>

      <button
        onClick={() => setAllOpen(true)}
        className="mt-8 border border-inkDark rounded-lg px-6 py-3 font-medium hover:bg-gray-100 focus-ring"
      >
        Show all {listing.reviewCount} reviews
      </button>

      <Calendar />

      <AllReviewsModal open={allOpen} onClose={() => setAllOpen(false)} />
    </div>
  );
}

function AllReviewsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const containerRef = useFocusTrap(open, onClose);
  if (!open) return null;
  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`All ${listing.reviewCount} reviews`}
      className="fixed inset-0 z-50 bg-white overflow-y-auto"
    >
      <div className="max-w-3xl mx-auto px-6 py-8">
        <button onClick={onClose} className="mb-8 p-2 rounded-full hover:bg-gray-100 focus-ring" aria-label="Close reviews">
          ✕
        </button>
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <Star size={20} fill="currentColor" /> {listing.rating} · {listing.reviewCount} reviews
        </h2>
        <div className="grid grid-cols-2 gap-x-10 gap-y-8">
          {reviews.map((r) => (
            <ReviewCard key={r.author} review={r} />
          ))}
          <p className="text-textMuted text-sm col-span-2 italic">
            Only the reviews visible in the reference&apos;s captured screenshots are shown here
            ({reviews.length} of {listing.reviewCount} total) — the remainder were not captured as source content.
          </p>
        </div>
      </div>
    </div>
  );
}
