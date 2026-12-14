import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { EVENT_CONFIG } from "@/data/event";

const SAND_PARTICLES = [
  { left: "11%", top: "68%", size: 2, delay: "0s", duration: "11s" },
  { left: "19%", top: "54%", size: 3, delay: "2.4s", duration: "13s" },
  { left: "28%", top: "74%", size: 2, delay: "1.1s", duration: "10s" },
  { left: "37%", top: "62%", size: 2, delay: "4.2s", duration: "14s" },
  { left: "46%", top: "70%", size: 3, delay: "0.7s", duration: "12s" },
  { left: "54%", top: "58%", size: 2, delay: "3.1s", duration: "11.5s" },
  { left: "63%", top: "72%", size: 2, delay: "1.8s", duration: "13.5s" },
  { left: "72%", top: "60%", size: 3, delay: "5s", duration: "12.5s" },
  { left: "81%", top: "69%", size: 2, delay: "2.9s", duration: "10.5s" },
  { left: "89%", top: "56%", size: 2, delay: "0.4s", duration: "14.5s" },
  { left: "24%", top: "82%", size: 2, delay: "3.7s", duration: "11s" },
  { left: "67%", top: "80%", size: 2, delay: "1.5s", duration: "12s" },
] as const;

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-canyon-obsidian"
    >
      {/* Responsive Dune Key Visuals: Landscape on Desktop, Portrait on Mobile */}
      <div className="pointer-events-none absolute inset-x-0 top-16 bottom-0 select-none">
        <Image
          src={EVENT_CONFIG.assets.heroDesktop}
          alt="D'MENSION — Bring The Heat, Own The Beat — K-Pop & Modern Dance Competition oleh Dance From Udinus"
          fill
          priority
          sizes="100vw"
          className="hidden md:block object-cover object-top"
        />
        <Image
          src={EVENT_CONFIG.assets.heroMobile}
          alt="D'MENSION — Bring The Heat, Own The Beat — K-Pop & Modern Dance Competition oleh Dance From Udinus"
          fill
          priority
          sizes="100vw"
          className="block md:hidden object-contain object-top"
        />

        {/* Subtle top blend seam below navbar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-canyon-obsidian/80 to-transparent"
        />

        {/* Signature Moment: Subtle Golden Eclipse Breathing Glow */}
        <div
          aria-hidden="true"
          className="animate-eclipse-pulse absolute left-1/2 top-[56%] md:top-[58%] h-[320px] w-[320px] md:h-[440px] md:w-[440px] rounded-full bg-[radial-gradient(circle,rgba(246,182,75,0.28)_0%,rgba(232,141,42,0.1)_46%,transparent_72%)] blur-2xl"
        />

        {/* Signature Moment: Delicate Floating Desert Dust */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          {SAND_PARTICLES.map((particle, index) => (
            <span
              key={index}
              className="animate-sand-drift absolute rounded-full bg-eclipse-gold/75"
              style={{
                left: particle.left,
                top: particle.top,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
              }}
            />
          ))}
        </div>

        {/* Bottom-up Canyon Obsidian Gradient: keeps poster title & golden moon clear */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[56%] sm:h-[48%] bg-gradient-to-t from-canyon-obsidian via-canyon-obsidian/88 to-transparent"
        />
        {/* Subtle edge vignette for legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_54%,rgba(12,7,4,0.58)_100%)]"
        />
      </div>

      {/* Bottom Content & Quick Actions */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 pt-64 sm:px-6 sm:pb-10 md:pt-72 lg:px-8 lg:pb-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-lg">
            <h1 className="sr-only">
              {EVENT_CONFIG.brand.eventName} — {EVENT_CONFIG.brand.tagline} (
              {EVENT_CONFIG.brand.subtitle} oleh {EVENT_CONFIG.brand.organizer})
            </h1>
            <p className="font-editorial text-lg italic tracking-wide text-eclipse-gold sm:text-xl">
              {EVENT_CONFIG.brand.organizer} untuk {EVENT_CONFIG.brand.festival}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-desert-parchment/90 sm:text-base">
              {EVENT_CONFIG.brand.heroDescription}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:flex-nowrap lg:shrink-0 lg:justify-end">
            <a
              href="#kategori"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[4px] bg-solar-amber px-5 py-3.5 text-sm font-semibold text-canyon-obsidian transition-all duration-150 hover:bg-eclipse-gold active:scale-[0.98]"
            >
              Daftar Sekarang
            </a>
            <a
              href="#kategori"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-hairline-gold bg-canyon-obsidian/80 px-4 py-3.5 text-sm font-medium text-desert-parchment backdrop-blur-xs transition-all duration-150 hover:border-eclipse-gold hover:bg-dune-shadow active:scale-[0.98]"
            >
              <span>Kategori Lomba</span>
              <ArrowDownRight className="h-4 w-4 text-eclipse-gold" />
            </a>
            <a
              href="#pendaftaran"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-hairline-gold bg-canyon-obsidian/80 px-4 py-3.5 text-sm font-medium text-desert-parchment backdrop-blur-xs transition-all duration-150 hover:border-eclipse-gold hover:bg-dune-shadow active:scale-[0.98]"
            >
              <span>Ketentuan &amp; Detail Acara</span>
              <ArrowDownRight className="h-4 w-4 text-eclipse-gold" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
