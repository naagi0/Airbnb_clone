"use client";
import Image from "next/image";
import { Grid3x3, Share, Heart } from "lucide-react";
import { photos, listing } from "@/data/property";

export default function PhotoGrid({ onOpenTour }: { onOpenTour: (index?: number) => void }) {
  const main = photos[0];
  const grid = photos.slice(1, 5);

  return (
    <section className="mx-auto max-w-[1760px] px-6 md:px-10 pt-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl md:text-[26px] font-semibold">{listing.title}</h1>
        <div className="flex gap-4 text-sm font-medium">
          <button className="flex items-center gap-2 underline hover:bg-gray-100 rounded-lg px-2 py-1 focus-ring">
            <Share size={16} /> Share
          </button>
          <button className="flex items-center gap-2 underline hover:bg-gray-100 rounded-lg px-2 py-1 focus-ring">
            <Heart size={16} /> Save
          </button>
        </div>
      </div>

      <div className="relative grid grid-cols-4 grid-rows-2 gap-2 rounded-2xl overflow-hidden h-[420px]">
        <button
          onClick={() => onOpenTour(0)}
          className="col-span-2 row-span-2 relative focus-ring group overflow-hidden"
          aria-label={`Open photo tour, ${main.room}`}
        >
          <Image
            src={main.src}
            alt={main.room}
            fill
            sizes="50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            priority
          />
        </button>
        {grid.map((p, i) => (
          <button
            key={p.id}
            onClick={() => onOpenTour(i + 1)}
            className="relative focus-ring group overflow-hidden"
            aria-label={`Open photo tour, ${p.room}`}
          >
            <Image
              src={p.src}
              alt={p.room}
              fill
              sizes="25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>
        ))}
        <button
          onClick={() => onOpenTour(0)}
          className="absolute bottom-4 right-4 bg-white text-sm font-medium px-4 py-2 rounded-lg shadow-md flex items-center gap-2 hover:bg-gray-100 focus-ring"
        >
          <Grid3x3 size={16} /> Show all photos
        </button>
      </div>
    </section>
  );
}
