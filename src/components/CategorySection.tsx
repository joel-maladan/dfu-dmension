"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  EVENT_CONFIG,
  type CategoryId,
  type CompetitionCategory,
} from "@/data/event";
import { CategoryModal } from "./CategoryModal";

type FilterValue = "all" | CategoryId;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "group", label: "Group" },
  { value: "solo", label: "Solo" },
];

export function CategorySection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [selectedCategory, setSelectedCategory] =
    useState<CompetitionCategory | null>(null);

  const visibleCategories =
    activeFilter === "all"
      ? EVENT_CONFIG.categories
      : EVENT_CONFIG.categories.filter((cat) => cat.id === activeFilter);

  const diagonalPhotos = [
    EVENT_CONFIG.recap.photos[0],
    EVENT_CONFIG.recap.photos[4],
    EVENT_CONFIG.recap.photos[5],
  ];

  return (
    <section
      id="kategori"
      className="relative overflow-hidden bg-canyon-obsidian py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column: Hairline-Ruled Exhibition Index ("The team behind this exhibit" cadence) */}
          <div className="lg:col-span-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs text-muted-sand">competition categories</p>
                <h2 className="mt-2 font-editorial text-3xl font-normal leading-tight text-desert-parchment sm:text-4xl">
                  Kategori lomba
                  <br />
                  D&rsquo;MENSION
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter kategori lomba"
                className="inline-flex items-center gap-5 self-start border-b border-hairline-subtle sm:self-end"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(option.value)}
                      className={`relative pb-2.5 text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? "text-desert-parchment font-semibold"
                          : "text-muted-sand hover:text-desert-parchment"
                      }`}
                    >
                      {option.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-solar-amber"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editorial Hairline-Ruled Division Entries */}
            <div className="mt-10 divide-y divide-hairline-subtle border-y border-hairline-subtle">
              {visibleCategories.map((category) => (
                <article
                  key={category.id}
                  onClick={() => setSelectedCategory(category)}
                  className="group cursor-pointer py-8 transition-colors duration-200 hover:bg-dune-shadow/60 -mx-4 px-4 rounded-[2px]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-medium tracking-[0.06em] text-desert-parchment transition-colors group-hover:text-eclipse-gold sm:text-3xl">
                        {category.name}
                      </h3>
                      <p className="mt-1 font-editorial text-sm italic text-eclipse-gold">
                        {category.divisionLabel}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="block text-base font-semibold tabular-nums text-eclipse-gold">
                        {category.registrationFee}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-muted-sand">
                        {category.feeNote}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-sand">
                    {category.summary}
                  </p>

                  <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs text-muted-sand">
                      <p>
                        {category.memberCount} &nbsp;/&nbsp; {category.duration}
                      </p>
                      {category.extraMemberNote && (
                        <p className="mt-1 text-[11px] text-muted-sand/85">
                          {category.extraMemberNote}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedCategory(category);
                      }}
                      className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-[4px] bg-solar-amber px-4 py-2.5 text-xs font-semibold tracking-wide text-canyon-obsidian shadow-[0_8px_24px_rgba(232,141,42,0.2)] transition-all duration-150 hover:bg-eclipse-gold group-hover:bg-eclipse-gold active:scale-[0.98] sm:w-auto sm:text-sm"
                    >
                      <span>Lihat Ketentuan &amp; Daftar</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-5 text-xs text-muted-sand">
              Klik kategori Group atau Solo untuk melihat syarat lengkap, kontak
              panitia, dan tautan pendaftaran resmi (Dinus Fest, GForm, &amp;
              Juklak).
            </p>
          </div>

          {/* Right Column: Monumental "OUR STAGE" Type with Diagonal Photo Vignettes */}
          <div className="relative lg:col-span-6 flex items-center justify-center py-6 lg:py-12">
            <div className="relative w-full max-w-lg select-none">
              <p className="mb-3 text-right text-xs text-muted-sand">
                {EVENT_CONFIG.brand.organizer.toLowerCase()}
              </p>

              <div className="relative flex flex-col items-end text-right leading-[0.86]">
                <span className="font-display text-[clamp(3.8rem,10vw,7.2rem)] font-medium tracking-[0.04em] text-desert-parchment">
                  OUR
                </span>
                <span className="font-display text-[clamp(3.8rem,10vw,7.2rem)] font-medium tracking-[0.04em] text-desert-parchment">
                  STAGE
                </span>

                {/* Cascading Diagonal Stage Vignettes — scaled so OUR STAGE stays legible */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  <div className="absolute left-[14%] top-[-14%] h-16 w-20 sm:h-18 sm:w-22 overflow-hidden rounded-[2px] shadow-[0_14px_36px_rgba(0,0,0,0.85)]">
                    <Image
                      src={diagonalPhotos[0].src}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute left-[34%] top-[24%] h-18 w-18 sm:h-20 sm:w-20 overflow-hidden rounded-[2px] shadow-[0_14px_36px_rgba(0,0,0,0.85)]">
                    <Image
                      src={diagonalPhotos[1].src}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute left-[54%] bottom-[-20%] h-18 w-22 sm:h-20 sm:w-24 overflow-hidden rounded-[2px] shadow-[0_14px_36px_rgba(0,0,0,0.85)]">
                    <Image
                      src={diagonalPhotos[2].src}
                      alt=""
                      fill
                      sizes="110px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CategoryModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </section>
  );
}
