import Image from "next/image";
import { EVENT_CONFIG } from "@/data/event";

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="relative bg-canyon-obsidian py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Narrative & Official Organizer Lockup */}
          <div className="lg:col-span-7">
            <p className="font-editorial text-lg italic text-eclipse-gold">
              {EVENT_CONFIG.brand.tagline}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-wide text-desert-parchment sm:text-3xl lg:text-4xl lg:leading-tight">
              {EVENT_CONFIG.brand.aboutTitle}
            </h2>

            <div className="mt-6 space-y-4 max-w-prose text-sm leading-relaxed text-muted-sand sm:text-base sm:leading-relaxed">
              {EVENT_CONFIG.brand.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Official Institutional Logos — unboxed, clean breathing room */}
            <div className="mt-10 pt-8 border-t border-hairline-subtle">
              <p className="text-xs text-muted-sand">
                Diselenggarakan oleh {EVENT_CONFIG.brand.organizer} dalam rangkaian{" "}
                {EVENT_CONFIG.brand.festival}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-8 sm:gap-10">
                <Image
                  src={EVENT_CONFIG.assets.dfuFull}
                  alt="Logo Dance From Udinus (DFU)"
                  width={120}
                  height={120}
                  className="h-14 w-auto object-contain opacity-95"
                />
                <span
                  aria-hidden="true"
                  className="h-10 w-px bg-hairline-subtle"
                />
                <Image
                  src={EVENT_CONFIG.assets.dinusFestLogo}
                  alt="Logo Dinus Fest 2027"
                  width={140}
                  height={118}
                  className="h-13 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Open Borderless Editorial Spec List */}
          <div className="lg:col-span-5 lg:pt-2">
            <dl className="divide-y divide-hairline-subtle">
              {EVENT_CONFIG.highlights.map((item) => (
                <div
                  key={item.label}
                  className="py-5 first:pt-0 last:pb-0"
                >
                  <dt className="text-xs font-medium text-muted-sand">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold tracking-wide text-desert-parchment sm:text-2xl">
                    {item.value}
                  </dd>
                  <dd className="mt-1 text-sm text-muted-sand">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
