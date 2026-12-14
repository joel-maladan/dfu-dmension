"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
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
      className="relative border-t border-hairline-subtle bg-canyon-obsidian py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-wide text-desert-parchment sm:text-3xl lg:text-4xl">
              {EVENT_CONFIG.recap.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-sand sm:text-base">
              {EVENT_CONFIG.recap.description}
            </p>
          </div>
          <p className="text-xs text-muted-sand">
            Klik foto untuk tampilan penuh
          </p>
        </div>

        {/* Borderless Editorial Photography Grid — captions below image so photos breathe */}
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group flex flex-col text-left focus-visible:outline-eclipse-gold"
              aria-label={`Perbesar foto: ${photo.alt}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-dune-shadow">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <span className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted-sand transition-colors duration-150 group-hover:text-desert-parchment sm:text-sm">
                {photo.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pure Cinema Darkroom Lightbox */}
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
              className="fixed inset-0 bg-black/94 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative z-10 w-full max-w-4xl"
            >
              <div className="mb-4 flex items-center justify-between text-sm text-muted-sand">
                <span className="tabular-nums">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-medium text-desert-parchment transition-colors hover:bg-dune-shadow"
                  aria-label="Tutup lightbox"
                >
                  <X className="h-4 w-4" />
                  <span>Tutup</span>
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-dune-shadow">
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-[4px] bg-black/65 p-2.5 text-desert-parchment backdrop-blur-xs transition-colors hover:bg-black/85 hover:text-eclipse-gold"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-[4px] bg-black/65 p-2.5 text-desert-parchment backdrop-blur-xs transition-colors hover:bg-black/85 hover:text-eclipse-gold"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm text-desert-parchment/90">
                {activePhoto.caption}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
