import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, EVENT_CONFIG } from "@/data/event";
import { RegistrationActionStack } from "./RegistrationActionStack";

export function RegistrationSection() {
  return (
    <section
      id="pendaftaran"
      className="relative border-t border-hairline-gold bg-dune-shadow/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-wide text-desert-parchment sm:text-3xl lg:text-4xl">
            Ketentuan, Timeline &amp; Alur Pendaftaran
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-sand sm:text-base">
            Ikuti urutan pendaftaran resmi agar datamu tercatat pada sistem
            Dinus Fest sekaligus terverifikasi oleh panitia Dance From Udinus.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Sequential Timeline */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-base font-semibold tracking-wider text-desert-parchment">
              Timeline Acara
            </h3>

            <ol className="mt-5 divide-y divide-hairline-gold rounded-[4px] border border-hairline-gold bg-canyon-obsidian">
              {EVENT_CONFIG.timeline.map((milestone) => (
                <li
                  key={milestone.step}
                  className="flex items-start gap-4 p-5 sm:p-6"
                >
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-hairline-gold bg-dune-shadow font-display text-xs font-semibold text-eclipse-gold tabular-nums">
                    {milestone.step}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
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

          {/* Right: 3 Official Registration Action Buttons */}
          <div className="lg:col-span-6">
            <div className="rounded-[4px] border border-hairline-gold bg-canyon-obsidian p-5 sm:p-7">
              <h3 className="font-display text-base font-semibold tracking-wider text-desert-parchment">
                Tautan Resmi Pendaftaran &amp; Juklak
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-sand">
                Pastikan langkah 01 di website Dinus Fest telah selesai sebelum
                melanjutkan pengisian Google Form di langkah 02.
              </p>

              <div className="mt-6">
                <RegistrationActionStack links={EVENT_CONFIG.defaultLinks} />
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-hairline-gold pt-5 sm:flex-row sm:items-center sm:justify-between">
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
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[4px] border border-hairline-gold bg-dune-shadow px-4 py-2.5 text-sm font-medium text-eclipse-gold transition-colors hover:border-eclipse-gold hover:bg-canyon-umber"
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
