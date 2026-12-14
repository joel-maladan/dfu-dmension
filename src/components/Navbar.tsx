"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EVENT_CONFIG } from "@/data/event";

const NAV_ITEMS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kategori", href: "#kategori" },
  { label: "Dokumentasi", href: "#recap" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? "bg-canyon-obsidian/95 backdrop-blur-md border-b border-hairline-subtle"
            : "bg-canyon-obsidian/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#beranda"
            className="group inline-flex items-center gap-3 text-desert-parchment focus-visible:outline-eclipse-gold"
          >
            <Image
              src={EVENT_CONFIG.assets.dfuMark}
              alt="Logo Dance From Udinus"
              width={26}
              height={26}
              className="h-6.5 w-6.5 object-contain opacity-95 transition-opacity duration-150 group-hover:opacity-100"
              priority
            />
            <span className="font-display text-sm sm:text-base font-semibold tracking-[0.14em] text-desert-parchment">
              {EVENT_CONFIG.brand.eventName}
            </span>
          </a>

          {/* Exhibition center editorial caption on large screens */}
          <p className="hidden lg:block text-xs tracking-wide text-muted-sand">
            k-pop &amp; modern dance — {EVENT_CONFIG.brand.festival.toLowerCase()}
          </p>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-sand transition-colors duration-150 hover:text-desert-parchment"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kategori"
              className="rounded-[4px] bg-solar-amber px-4 py-2 text-sm font-semibold text-canyon-obsidian transition-all duration-150 hover:bg-eclipse-gold active:scale-[0.98]"
            >
              Daftar
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex md:hidden items-center justify-center rounded-[4px] p-2 text-desert-parchment transition-colors hover:bg-dune-shadow active:scale-[0.96]"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi mobile"
            className="fixed inset-0 z-50 md:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-y-0 right-0 flex w-[82%] max-w-xs flex-col bg-dune-shadow p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-5 border-b border-hairline-subtle">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={EVENT_CONFIG.assets.dfuMark}
                    alt="Logo DFU"
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                  <span className="font-display text-sm font-semibold tracking-[0.14em] text-desert-parchment">
                    {EVENT_CONFIG.brand.eventName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[4px] p-1.5 text-muted-sand hover:bg-dune-elevated hover:text-desert-parchment"
                  aria-label="Tutup menu navigasi"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1" aria-label="Menu mobile">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-[4px] px-3 py-3 text-base font-medium text-desert-parchment transition-colors hover:bg-dune-elevated hover:text-eclipse-gold"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-auto pt-6 border-t border-hairline-subtle">
                <div className="flex items-center gap-4">
                  <Image
                    src={EVENT_CONFIG.assets.dfuMark}
                    alt="Dance From Udinus"
                    width={24}
                    height={24}
                    className="h-6 w-auto object-contain opacity-85"
                  />
                  <Image
                    src={EVENT_CONFIG.assets.dinusFestLogo}
                    alt="Dinus Fest 2027"
                    width={36}
                    height={30}
                    className="h-7 w-auto object-contain opacity-95"
                  />
                </div>
                <a
                  href="#kategori"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 flex w-full items-center justify-center rounded-[4px] bg-solar-amber px-4 py-3 text-sm font-semibold text-canyon-obsidian transition-colors hover:bg-eclipse-gold active:scale-[0.98]"
                >
                  Daftar Sekarang
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
