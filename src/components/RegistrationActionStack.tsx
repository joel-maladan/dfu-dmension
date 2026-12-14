import { ArrowUpRight } from "lucide-react";
import { EVENT_CONFIG, type RegistrationLinks } from "@/data/event";

interface RegistrationActionStackProps {
  links: RegistrationLinks;
  compact?: boolean;
}

export function RegistrationActionStack({
  links,
  compact = false,
}: RegistrationActionStackProps) {
  return (
    <div className="flex flex-col gap-3">
      {EVENT_CONFIG.registrationSteps.map((step) => {
        const href = links[step.linkKey];

        const surfaceClasses =
          step.variant === "primary"
            ? "bg-solar-amber text-canyon-obsidian hover:bg-eclipse-gold"
            : step.variant === "secondary"
              ? "bg-canyon-umber text-desert-parchment hover:bg-[#381D10]"
              : "bg-dune-elevated text-desert-parchment hover:bg-canyon-umber";

        const numberClasses =
          step.variant === "primary"
            ? "text-canyon-obsidian/70"
            : "text-eclipse-gold";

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
            className={`group flex items-start justify-between gap-4 rounded-[4px] transition-all duration-150 active:scale-[0.985] ${
              compact ? "px-4 py-3.5" : "px-5 py-4"
            } ${surfaceClasses}`}
          >
            <div className="flex items-baseline gap-4 min-w-0">
              <span
                className={`shrink-0 font-display text-xs font-semibold tracking-wider tabular-nums ${numberClasses}`}
              >
                {step.stepNumber}
              </span>
              <div className="min-w-0">
                <span className="block text-sm sm:text-base font-semibold leading-snug">
                  {step.title}
                </span>
                <span
                  className={`mt-0.5 block text-xs sm:text-sm leading-snug ${subtitleClasses}`}
                >
                  {step.subtitle}
                </span>
              </div>
            </div>

            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 opacity-75 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              aria-hidden="true"
            />
          </a>
        );
      })}
    </div>
  );
}
