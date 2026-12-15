import Image from "next/image";
import { EVENT_CONFIG } from "@/data/event";

export function AboutSection() {
  const portraitLeft = EVENT_CONFIG.recap.photos[3]; // Formasi pembuka tim Group
  const portraitRight = EVENT_CONFIG.recap.photos[5]; // Koreografi kompak kru dance
  const tiltedOverlayPhoto = EVENT_CONFIG.recap.photos[0]; // Aksi panggung utama D'MENSION

  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-canyon-obsidian py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Whisper-quiet left margin note + right editorial intro (inspired by ART header) */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-xs leading-relaxed text-muted-sand">
            dance from udinus
            <br />
            {EVENT_CONFIG.brand.festival.toLowerCase()}
          </p>
          <p className="max-w-xs text-xs leading-relaxed text-muted-sand sm:text-right">
            {EVENT_CONFIG.brand.aboutParagraphs[0]}
          </p>
        </div>

        {/* Monumental Sculptural Serif Title with Tilted Floating Stage Frame */}
        <div className="relative my-14 sm:my-20 flex flex-col items-center justify-center">
          <div className="relative inline-flex items-center justify-center select-none">
            <h2 className="font-display text-center text-[clamp(3.1rem,11.5vw,9.25rem)] font-medium leading-[0.88] tracking-[0.04em] text-desert-parchment">
              D&rsquo;MENSION
            </h2>

            {/* Slightly tilted floating editorial vignette overlapping center-left of letterforms */}
            <div className="pointer-events-none hidden sm:block absolute left-[29%] top-[44%] -translate-y-1/2 -rotate-6 w-[clamp(6rem,11.5vw,9rem)] aspect-[3/4] overflow-hidden rounded-[2px] shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
              <Image
                src={tiltedOverlayPhoto.src}
                alt={tiltedOverlayPhoto.alt}
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>

          <p className="mt-10 font-editorial text-2xl italic tracking-wide text-eclipse-gold sm:mt-14 sm:text-3xl">
            K-Pop &amp; Modern
          </p>

          {/* Chronicle-inspired Horizontal Micro Fact Strip */}
          <div className="mt-8 w-full max-w-2xl">
            <div className="grid grid-cols-3 gap-4 text-center">
              {EVENT_CONFIG.highlights.slice(1, 4).map((item) => (
                <div key={item.label} className="px-1">
                  <p className="text-[11px] sm:text-xs text-muted-sand">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-desert-parchment">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative mt-4 flex items-center justify-between px-[16%]">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-hairline-subtle"
              />
              <span className="relative h-1.5 w-1.5 rotate-45 bg-eclipse-gold" />
              <span className="relative h-1.5 w-1.5 rotate-45 bg-eclipse-gold" />
              <span className="relative h-1.5 w-1.5 rotate-45 bg-eclipse-gold" />
            </div>
          </div>
        </div>

        {/* Staggered Vertical Exhibition Photography + Monumental Manifesto ("TOUCH / THE / ETERNITY" cadence) */}
        <div className="mt-24 sm:mt-32 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Margin Annotation */}
          <div className="lg:col-span-2">
            <p className="text-xs leading-relaxed text-muted-sand">
              stage experience
              <br />
              semarang
            </p>
          </div>

          {/* Center Staggered Vertical Photo Duo */}
          <div className="lg:col-span-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-start">
              <div className="sm:col-span-5">
                <p className="mb-5 max-w-[24ch] text-xs leading-relaxed text-muted-sand">
                  {EVENT_CONFIG.brand.aboutParagraphs[1]}
                </p>
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-dune-shadow">
                  <Image
                    src={portraitLeft.src}
                    alt={portraitLeft.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 38vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="sm:col-span-5 sm:col-start-7 sm:mt-16">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-dune-shadow">
                  <Image
                    src={portraitRight.src}
                    alt={portraitRight.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 38vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 max-w-[28ch] text-xs leading-relaxed text-muted-sand">
                  Terbuka bagi penari pelajar, mahasiswa, dan umum untuk
                  menguasai panggung {EVENT_CONFIG.brand.festival} di{" "}
                  {EVENT_CONFIG.brand.university}.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Staggered Monumental Typographic Statement: BRING / THE HEAT / OWN THE BEAT */}
        <div className="mt-16 sm:mt-24 border-b border-hairline-subtle pb-16 sm:pb-20">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline">
            <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[0.06em] text-desert-parchment sm:col-span-4">
              BRING
            </p>
            <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[0.06em] text-eclipse-gold sm:col-span-4 sm:translate-y-4">
              THE HEAT
            </p>
            <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[0.06em] text-desert-parchment sm:col-span-4 sm:text-right sm:translate-y-8">
              OWN THE BEAT
            </p>
          </div>

          {/* Official Institutional Lockup */}
          <div className="mt-16 sm:mt-20 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-7 sm:gap-9">
              <Image
                src={EVENT_CONFIG.assets.dfuFull}
                alt="Logo Dance From Udinus (DFU)"
                width={116}
                height={122}
                className="h-14 w-auto object-contain opacity-95"
              />
              <span
                aria-hidden="true"
                className="h-10 w-px bg-hairline-subtle"
              />
              <Image
                src={EVENT_CONFIG.assets.dinusFestLogo}
                alt="Logo Dinus Fest 2027"
                width={136}
                height={114}
                className="h-13 w-auto object-contain"
              />
            </div>

            <a
              href="#kategori"
              className="inline-flex items-center gap-3 self-start text-xs font-medium tracking-wider text-eclipse-gold transition-colors hover:text-desert-parchment sm:self-auto"
            >
              <span>jelajahi kategori lomba</span>
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-eclipse-gold"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
