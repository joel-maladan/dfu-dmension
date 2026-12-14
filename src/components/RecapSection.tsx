"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { EVENT_CONFIG } from "@/data/event";

export function RecapSection() {
  const photos = EVENT_CONFIG.recap.photos;
  // Duplicate track for seamless continuous marquee + free manual scrolling
  const filmstripPhotos = [...photos, ...photos, ...photos];

  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handlePrevLightbox = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const handleNextLightbox = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  // Pause auto-scroll briefly after manual button/touch interaction
  const pauseTemporarily = useCallback((durationMs = 2600) => {
    pausedRef.current = true;
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, durationMs);
  }, []);

  // Continuous gentle horizontal drift that coexists with native swipe/scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Start in the middle copy so scrolling left immediately works smoothly
    const singleSetWidth = track.scrollWidth / 3;
    if (track.scrollLeft === 0 && singleSetWidth > 0) {
      track.scrollLeft = singleSetWidth;
    }

    let rafId = 0;
    const step = () => {
      const el = trackRef.current;
      if (el && !pausedRef.current && activeIndex === null) {
        const setWidth = el.scrollWidth / 3;
        if (setWidth > 0) {
          el.scrollLeft += 0.65;
          if (el.scrollLeft >= setWidth * 2) {
            el.scrollLeft -= setWidth;
          } else if (el.scrollLeft <= 0) {
            el.scrollLeft += setWidth;
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, [activeIndex]);

  const scrollStripBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    pauseTemporarily(3200);
    const delta = Math.min(420, el.clientWidth * 0.78) * direction;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
      if (event.key === "ArrowLeft") handlePrevLightbox();
      if (event.key === "ArrowRight") handleNextLightbox();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, handleClose, handleNextLightbox, handlePrevLightbox]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="recap"
      className="relative border-t border-hairline-subtle bg-canyon-obsidian py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs text-muted-sand">exhibition archive</p>
            <h2 className="mt-2 font-editorial text-3xl font-normal leading-tight text-desert-parchment sm:text-4xl lg:text-5xl">
              {EVENT_CONFIG.recap.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-sand sm:text-base">
              {EVENT_CONFIG.recap.description}
            </p>
          </div>

          {/* Circular Editorial Navigation Controls (echoing reference circular arrow) */}
          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="mr-2 hidden sm:inline text-xs text-muted-sand">
              geser atau klik foto
            </span>
            <button
              type="button"
              onClick={() => scrollStripBy(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dune-elevated text-desert-parchment transition-colors duration-150 hover:bg-canyon-umber hover:text-eclipse-gold active:scale-[0.95]"
              aria-label="Geser dokumentasi ke kiri"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStripBy(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-desert-parchment text-canyon-obsidian transition-colors duration-150 hover:bg-solar-amber active:scale-[0.95]"
              aria-label="Geser dokumentasi ke kanan"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Bleed Dynamic Horizontal Filmstrip */}
      <div className="relative mt-12">
        {/* Soft obsidian edge fades so horizontal motion looks architectural */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-20 bg-gradient-to-r from-canyon-obsidian to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-20 bg-gradient-to-l from-canyon-obsidian to-transparent"
        />

        <div
          ref={trackRef}
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onTouchStart={() => pauseTemporarily(3500)}
          onPointerDown={() => pauseTemporarily(3000)}
          aria-label="Galeri dokumentasi D'MENSION yang dapat digeser"
          className="no-scrollbar flex gap-5 sm:gap-7 overflow-x-auto px-6 sm:px-14 pb-2 cursor-grab active:cursor-grabbing"
        >
          {filmstripPhotos.map((photo, idx) => {
            const realIndex = idx % photos.length;
            // Subtle exhibition cadence: alternating slight height/offset feel without messy alignment
            const isFeaturedFrame = realIndex === 0 || realIndex === 2;
            return (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(realIndex)}
                className={`group flex shrink-0 flex-col text-left focus-visible:outline-eclipse-gold ${
                  isFeaturedFrame
                    ? "w-[74vw] sm:w-[340px] lg:w-[380px]"
                    : "w-[68vw] sm:w-[300px] lg:w-[330px]"
                }`}
                aria-label={`Perbesar foto: ${photo.alt}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-dune-shadow">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 75vw, 380px"
                    draggable={false}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <span className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-muted-sand transition-colors duration-150 group-hover:text-desert-parchment sm:text-sm">
                  {photo.caption}
                </span>
              </button>
            );
          })}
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

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-dune-shadow">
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
                  onClick={handlePrevLightbox}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/65 p-2.5 text-desert-parchment backdrop-blur-xs transition-colors hover:bg-black/85 hover:text-eclipse-gold"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNextLightbox}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/65 p-2.5 text-desert-parchment backdrop-blur-xs transition-colors hover:bg-black/85 hover:text-eclipse-gold"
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
