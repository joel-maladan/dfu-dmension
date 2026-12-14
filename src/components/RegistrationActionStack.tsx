import { ArrowUpRight, FileText, ExternalLink, ClipboardList } from "lucide-react";
import { EVENT_CONFIG, type RegistrationLinks } from "@/data/event";

interface RegistrationActionStackProps {
  links: RegistrationLinks;
  compact?: boolean;
}

const STEP_ICONS = {
  dinusFestUrl: ExternalLink,
  gformUrl: ClipboardList,
  juklakUrl: FileText,
} as const;

export function RegistrationActionStack({
  links,
  compact = false,
}: RegistrationActionStackProps) {
  return (
    <div className="flex flex-col gap-3">
      {EVENT_CONFIG.registrationSteps.map((step) => {
        const href = links[step.linkKey];
        const Icon = STEP_ICONS[step.linkKey];

        const variantClasses =
          step.variant === "primary"
            ? "bg-solar-amber text-canyon-obsidian border-solar-amber hover:bg-eclipse-gold hover:border-eclipse-gold"
            : step.variant === "secondary"
              ? "bg-canyon-umber text-desert-parchment border-eclipse-gold/45 hover:border-eclipse-gold hover:bg-[#361A0D]"
              : "bg-canyon-obsidian text-desert-parchment border-hairline-gold hover:border-eclipse-gold hover:bg-dune-shadow";

        const badgeClasses =
          step.variant === "primary"
            ? "border-canyon-obsidian/25 bg-canyon-obsidian/10 text-canyon-obsidian"
            : "border-hairline-gold bg-canyon-obsidian/60 text-eclipse-gold";

        const subtitleClasses =
          step.variant === "primary"
            ? "text-canyon-obsidian/80"
            : "text-muted-sand";

        return (
          <a
            key={step.linkKey}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-start justify-between gap-4 rounded-[4px] border transition-all duration-150 active:scale-[0.985] ${
              compact ? "px-4 py-3.5" : "px-5 py-4"
            } ${variantClasses}`}
          >
            <div className="flex items-start gap-3.5">
              <span
                className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border text-xs font-semibold tabular-nums ${badgeClasses}`}
              >
                {step.stepNumber}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-semibold leading-snug">
                    {step.title}
                  </span>
                </div>
                <p className={`mt-0.5 text-xs sm:text-sm leading-snug ${subtitleClasses}`}>
                  {step.subtitle}
                </p>
              </div>
            </div>

            <div className="mt-1 flex shrink-0 items-center gap-1.5 opacity-80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
              <Icon className="h-4 w-4" aria-hidden="true" />
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </div>
          </a>
        );
      })}
    </div>
  );
}
