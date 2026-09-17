"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { photos } from "@/data/property";
import { useFocusTrap } from "@/lib/useFocusTrap";

export default function PhotoTour({
  open,
  onClose,
  onOpenLightbox,
}: {
  open: boolean;
  onClose: () => void;
  onOpenLightbox: (index: number) => void;
}) {
  const containerRef = useFocusTrap(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo tour"
          className="fixed inset-0 z-50 bg-white overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 md:px-10 py-4 border-b border-gray-200">
            <button
              onClick={onClose}
              aria-label="Close photo tour"
              className="p-2 rounded-full hover:bg-gray-100 focus-ring"
            >
              <X size={22} />
            </button>
            <div className="flex gap-4 text-sm font-medium">
              <button className="underline focus-ring">Share</button>
              <button className="underline focus-ring">Save</button>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-6 md:px-10 py-8 space-y-10">
            {photos.map((p, i) => (
              <motion.figure
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.35 }}
              >
                <button
                  onClick={() => onOpenLightbox(i)}
                  className="w-full relative aspect-[3/2] rounded-xl overflow-hidden focus-ring group"
                  aria-label={`Open ${p.room} in lightbox`}
                >
                  <Image
                    src={p.src}
                    alt={p.room}
                    fill
                    sizes="800px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-3">
                  <p className="font-medium">{p.room}</p>
                  <p className="text-textMuted text-sm">{p.detail}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
