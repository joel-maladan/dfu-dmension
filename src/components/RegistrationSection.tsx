import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, EVENT_CONFIG } from "@/data/event";
import { RegistrationActionStack } from "./RegistrationActionStack";

export function RegistrationSection() {
  return (
    <section
      id="pendaftaran"
      className="relative border-t border-hairline-subtle bg-canyon-obsidian py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-wide text-desert-parchment sm:text-3xl lg:text-4xl">
            Ketentuan, Timeline &amp; Alur Pendaftaran
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-sand sm:text-base">
            Ikuti urutan pendaftaran resmi agar datamu tercatat pada sistem{" "}
            {EVENT_CONFIG.brand.festival} sekaligus terverifikasi oleh panitia{" "}
            {EVENT_CONFIG.brand.organizer}.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Open Borderless Timeline */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-sm font-semibold tracking-wider text-muted-sand">
              Timeline Acara
            </h3>

            <ol className="mt-6 divide-y divide-hairline-subtle">
              {EVENT_CONFIG.timeline.map((milestone) => (
                <li
                  key={milestone.step}
                  className="flex items-start gap-5 py-6 first:pt-0 last:pb-0"
                >
                  <span className="mt-0.5 shrink-0 font-display text-sm font-semibold text-eclipse-gold tabular-nums">
                    {milestone.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="text-base font-semibold text-desert-parchment">
                        {milestone.title}
                      </h4>
                      <span className="font-editorial text-sm italic text-eclipse-gold">
                        {milestone.date}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-sand">
                      {milestone.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Borderless Tonal Surface for 3 Official Registration Steps */}
          <div className="lg:col-span-6">
            <div className="rounded-[4px] bg-dune-shadow p-6 sm:p-8">
              <h3 className="font-display text-base font-semibold tracking-wider text-desert-parchment">
                Tautan Resmi Pendaftaran &amp; Juklak
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-sand">
                Selesaikan langkah 01 di website Dinus Fest terlebih dahulu
                sebelum melanjutkan pengisian Google Form di langkah 02.
              </p>

              <div className="mt-6">
                <RegistrationActionStack links={EVENT_CONFIG.defaultLinks} />
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-hairline-subtle pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-desert-parchment">
                    Butuh bantuan pendaftaran?
                  </p>
                  <p className="text-xs text-muted-sand">
                    {EVENT_CONFIG.contact.name} ({EVENT_CONFIG.contact.whatsappDisplay})
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-eclipse-gold transition-colors hover:text-desert-parchment"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
