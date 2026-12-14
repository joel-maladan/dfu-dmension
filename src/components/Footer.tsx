import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, EVENT_CONFIG, type SocialLink } from "@/data/event";
import { DfuLogo } from "./DfuLogo";

function SocialIcon({ platform }: { platform: SocialLink["platform"] }) {
  if (platform === "youtube") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V8.96a6.33 6.33 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.25 6.34 6.34 0 0 0 9.49 21.6a6.34 6.34 0 0 0 6.34-6.34V8.8a8.26 8.26 0 0 0 4.84 1.56V6.92a4.85 4.85 0 0 1-1.08-.23Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-hairline-gold bg-canyon-obsidian text-desert-parchment">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <DfuLogo size={34} className="text-eclipse-gold" />
              <div>
                <p className="font-display text-lg font-semibold tracking-[0.12em] text-desert-parchment">
                  {EVENT_CONFIG.brand.organizer.toUpperCase()}
                </p>
                <p className="text-xs text-muted-sand">
                  {EVENT_CONFIG.brand.eventName} — {EVENT_CONFIG.brand.festival}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-sand">
              Unit Kegiatan Mahasiswa tari modern &amp; K-Pop{" "}
              {EVENT_CONFIG.brand.university}. Menghadirkan panggung kompetisi
              dan karya visual bagi generasi dancer muda.
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-[4px] border border-hairline-gold bg-dune-shadow px-4 py-2.5 text-sm font-medium text-eclipse-gold transition-colors hover:border-eclipse-gold hover:bg-canyon-umber"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Contact Person Panitia</span>
            </a>
          </div>

          {/* Projects Column */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wider text-desert-parchment">
              Projects
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-sand">
              {EVENT_CONFIG.footer.projects.map((project) => (
                <li key={project} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-2.5 shrink-0 bg-solar-amber"
                  />
                  <span>{project}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Platforms Column */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold tracking-wider text-desert-parchment">
              Subscribe to our Platform.
            </h2>
            <ul className="mt-4 space-y-2.5">
              {EVENT_CONFIG.footer.socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-[4px] border border-hairline-gold bg-dune-shadow px-3.5 py-2.5 text-sm text-muted-sand transition-colors hover:border-eclipse-gold hover:text-desert-parchment"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="text-eclipse-gold">
                        <SocialIcon platform={social.platform} />
                      </span>
                      <span className="truncate">{social.handle}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted-sand transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-eclipse-gold"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline-gold pt-6 text-xs text-muted-sand sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {EVENT_CONFIG.brand.copyrightYear} {EVENT_CONFIG.brand.organizer}{" "}
            ({EVENT_CONFIG.brand.organizerShort}). All rights reserved.
          </p>
          <p className="font-editorial text-sm italic text-eclipse-gold/90">
            {EVENT_CONFIG.brand.eventName} — {EVENT_CONFIG.brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
