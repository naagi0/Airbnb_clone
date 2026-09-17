"use client";
import { useState } from "react";
import Header from "@/components/Header";
import PhotoGrid from "@/components/PhotoGrid";
import ListingBody from "@/components/ListingBody";
import BookingSidebar from "@/components/BookingSidebar";
import PhotoTour from "@/components/PhotoTour";
import Lightbox from "@/components/Lightbox";

export default function Home() {
  const [tourOpen, setTourOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <main>
      <Header />
      <PhotoGrid onOpenTour={() => setTourOpen(true)} />

      <div className="mx-auto max-w-[1760px] px-6 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <ListingBody />
        </div>
        <div className="lg:col-span-1">
          <BookingSidebar />
        </div>
      </div>

      <PhotoTour
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        onOpenLightbox={(i) => {
          setTourOpen(false);
          setLightboxIndex(i);
        }}
      />

      <Lightbox
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </main>
  );
}
