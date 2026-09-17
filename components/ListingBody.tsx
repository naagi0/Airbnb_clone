"use client";
import { useState } from "react";
import Image from "next/image";
import {
  Trees, Fan, KeyRound, Utensils, Wifi, Briefcase, Car, Waves, Bath,
  PawPrint, Camera, ShieldOff, MapPin, ChevronRight, Star,
} from "lucide-react";
import { listing, host, reviews, nearby } from "@/data/property";

const iconMap: Record<string, any> = {
  trees: Trees, fan: Fan, key: KeyRound, utensils: Utensils, wifi: Wifi,
  briefcase: Briefcase, car: Car, waves: Waves, bath: Bath, "paw-print": PawPrint,
  camera: Camera, "shield-off": ShieldOff,
};

function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = iconMap[name] ?? Wifi;
  return <Cmp className={className} strokeWidth={1.5} />;
}

export default function ListingBody() {
  const [descExpanded, setDescExpanded] = useState(false);
  const [amenitiesOpen, setAmenitiesOpen] = useState(false);
  const [reviewsExpanded, setReviewsExpanded] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-8">
      {/* Meta + host avatar */}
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

      {/* Guest favourite banner */}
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

      <div className="border-b border-gray-200" />

      {/* Highlights */}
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

      {/* Description */}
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

      {/* Where you'll sleep */}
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

      {/* Amenities */}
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
          onClick={() => setAmenitiesOpen(true)}
          className="mt-6 border border-inkDark rounded-lg px-6 py-3 font-medium hover:bg-gray-100 focus-ring"
        >
          Show all {listing.amenitiesTotal} amenities
        </button>
      </div>

      {/* Rating summary */}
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
          {reviews.map((r) => {
            const expanded = reviewsExpanded[r.author];
            const long = r.text.length > 180;
            return (
              <div key={r.author}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-11 h-11 rounded-full bg-gray-300 flex items-center justify-center font-medium">
                    {r.author[0]}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{r.author}</p>
                    <p className="text-textMuted text-xs">{r.tenure}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs mb-1">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={10} fill="currentColor" />
                  ))}
                  <span className="text-textMuted">· {r.timeAgo}</span>
                </div>
                <p className={`text-sm leading-relaxed ${long && !expanded ? "line-clamp-3" : ""}`}>{r.text}</p>
                {long && (
                  <button
                    onClick={() => setReviewsExpanded((s) => ({ ...s, [r.author]: !expanded }))}
                    className="underline text-sm font-medium mt-1 focus-ring"
                  >
                    {expanded ? "Show less" : "Show more"}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <button className="mt-8 border border-inkDark rounded-lg px-6 py-3 font-medium hover:bg-gray-100 focus-ring">
          Show all {listing.reviewCount} reviews
        </button>
      </div>

      {/* Location */}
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

      {/* Meet host */}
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

      {/* Things to know */}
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

      {/* Nearby */}
      <div>
        <h3 className="text-xl font-semibold mb-4">More stays nearby</h3>
        <div className="grid grid-cols-3 gap-4">
          {nearby.map((n) => (
            <div key={n.title}>
              <div className="relative h-48 rounded-xl overflow-hidden mb-2">
                <Image src={n.src} alt={n.title} fill sizes="30vw" className="object-cover" />
              </div>
              <p className="text-sm font-medium truncate">{n.title}</p>
              <p className="text-sm text-textMuted">
                {listing.currency}{n.price.toLocaleString("en-IN")} · ★ {n.rating}
              </p>
            </div>
          ))}
        </div>
      </div>

      {amenitiesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All amenities"
          className="fixed inset-0 z-50 bg-white overflow-y-auto"
        >
          <div className="max-w-2xl mx-auto px-6 py-8">
            <button
              onClick={() => setAmenitiesOpen(false)}
              className="mb-8 p-2 rounded-full hover:bg-gray-100 focus-ring"
              aria-label="Close amenities"
            >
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
      )}
    </div>
  );
}
