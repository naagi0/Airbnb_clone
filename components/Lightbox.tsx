"use client";
import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { photos } from "@/data/property";
import { useFocusTrap } from "@/lib/useFocusTrap";

export default function Lightbox({
  index,
  onClose,
  onNavigate,
}: {
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const open = index !== null;
  const containerRef = useFocusTrap(open, onClose);

  const goPrev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + photos.length) % photos.length);
  }, [index, onNavigate]);

  const goNext = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % photos.length);
  }, [index, onNavigate]);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, goPrev, goNext]);

  return (
    <AnimatePresence>
      {open && index !== null && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${photos[index].room}, photo ${index + 1} of ${photos.length}`}
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-6 left-6 text-white p-2 rounded-full hover:bg-white/10 focus-ring"
          >
            <X size={24} />
          </button>

          <p className="absolute top-7 right-6 text-white text-sm">
            {index + 1} / {photos.length}
          </p>

          <button
            onClick={goPrev}
            aria-label="Previous photo"
            className="absolute left-4 md:left-8 text-white p-3 rounded-full hover:bg-white/10 focus-ring"
          >
            <ChevronLeft size={28} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={photos[index].id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="relative w-[80vw] h-[80vh] max-w-5xl"
            >
              <Image
                src={photos[index].src}
                alt={photos[index].room}
                fill
                sizes="80vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>

          <button
            onClick={goNext}
            aria-label="Next photo"
            className="absolute right-4 md:right-8 text-white p-3 rounded-full hover:bg-white/10 focus-ring"
          >
            <ChevronRight size={28} />
          </button>

          <div className="absolute bottom-6 text-white text-center">
            <p className="font-medium">{photos[index].room}</p>
            <p className="text-sm text-gray-300">{photos[index].detail}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
