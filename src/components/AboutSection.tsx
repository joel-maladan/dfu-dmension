import { Calendar, MapPin, Trophy, Users } from "lucide-react";
import { EVENT_CONFIG } from "@/data/event";

const HIGHLIGHT_ICONS = [Calendar, MapPin, Users, Trophy] as const;

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="relative border-t border-hairline-gold bg-canyon-obsidian py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Narrative Column */}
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

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-hairline-gold pt-6 text-sm">
              <div>
                <span className="text-muted-sand">Penyelenggara</span>
                <p className="mt-0.5 font-semibold text-desert-parchment">
                  {EVENT_CONFIG.brand.organizer} ({EVENT_CONFIG.brand.organizerShort})
                </p>
              </div>
              <div className="h-8 w-px bg-hairline-gold hidden sm:block" />
              <div>
                <span className="text-muted-sand">Institusi</span>
                <p className="mt-0.5 font-semibold text-desert-parchment">
                  {EVENT_CONFIG.brand.university}
                </p>
              </div>
            </div>
          </div>

          {/* Architectural Hairline-Ruled Info Grid */}
          <div className="lg:col-span-5">
            <div className="rounded-[4px] border border-hairline-gold bg-dune-shadow divide-y divide-hairline-gold">
              {EVENT_CONFIG.highlights.map((item, index) => {
                const Icon = HIGHLIGHT_ICONS[index] ?? Calendar;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 px-5 py-4 sm:px-6 sm:py-5"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-hairline-gold bg-canyon-obsidian text-eclipse-gold">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-sand">
                        {item.label}
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold tracking-wide text-desert-parchment sm:text-lg">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-sand">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
