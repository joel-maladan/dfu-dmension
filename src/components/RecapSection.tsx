"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { EVENT_CONFIG } from "@/data/event";

export function RecapSection() {
  const photos = EVENT_CONFIG.recap.photos;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
      if (event.key === "ArrowLeft") handlePrev();
      if (event.key === "ArrowRight") handleNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, handleClose, handleNext, handlePrev]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="recap"
      className="relative border-t border-hairline-gold bg-canyon-obsidian py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-wide text-desert-parchment sm:text-3xl lg:text-4xl">
              {EVENT_CONFIG.recap.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-sand sm:text-base">
              {EVENT_CONFIG.recap.description}
            </p>
          </div>
          <p className="text-xs text-muted-sand">
            Klik foto untuk melihat tampilan penuh
          </p>
        </div>

        {/* 2x2 on Mobile, 4-Column Editorial Strip on Desktop */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative aspect-[4/3] overflow-hidden rounded-[4px] border border-hairline-gold bg-dune-shadow text-left transition-colors duration-200 hover:border-eclipse-gold/70 focus-visible:outline-eclipse-gold"
              aria-label={`Perbesar foto: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-canyon-obsidian/85 via-canyon-obsidian/15 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95"
              />
              <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-[4px] border border-hairline-gold bg-canyon-obsidian/75 text-eclipse-gold opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="absolute inset-x-3 bottom-3 line-clamp-2 text-xs font-medium leading-snug text-desert-parchment">
                {photo.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau foto recap D'MENSION"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={handleClose}
              className="fixed inset-0 bg-canyon-obsidian/92 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative z-10 w-full max-w-4xl"
            >
              <div className="mb-3 flex items-center justify-between text-sm text-muted-sand">
                <span className="tabular-nums">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-hairline-gold bg-dune-shadow px-3 py-1.5 text-xs font-medium text-desert-parchment transition-colors hover:border-eclipse-gold"
                  aria-label="Tutup lightbox"
                >
                  <X className="h-4 w-4" />
                  <span>Tutup</span>
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-hairline-gold bg-dune-shadow">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                  priority
                />

                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-[4px] border border-hairline-gold bg-canyon-obsidian/80 p-2.5 text-desert-parchment transition-colors hover:border-eclipse-gold hover:text-eclipse-gold"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-[4px] border border-hairline-gold bg-canyon-obsidian/80 p-2.5 text-desert-parchment transition-colors hover:border-eclipse-gold hover:text-eclipse-gold"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-sm text-desert-parchment/90">
                {activePhoto.caption}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
