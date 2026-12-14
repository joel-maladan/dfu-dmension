"use client";

import { useState } from "react";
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

  return (
    <section
      id="kategori"
      className="relative border-t border-hairline-subtle bg-canyon-obsidian py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Minimalist Underline Filter Tabs */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-wide text-desert-parchment sm:text-3xl lg:text-4xl">
              Daftar Kategori Lomba
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-sand sm:text-base">
              Pilih divisi sesuai format penampilanmu — keduanya terbuka untuk
              K-Pop Dance Cover maupun Modern Dance. Buka kartu untuk melihat
              syarat lengkap dan tautan pendaftaran.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori lomba"
            className="inline-flex items-center gap-6 self-start border-b border-hairline-subtle sm:self-end"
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
                  className={`relative pb-3 text-sm font-medium transition-colors duration-150 ${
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

        {/* Borderless Tonal Category Surfaces */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 lg:gap-8 ${
            visibleCategories.length === 1 ? "max-w-2xl" : "md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              onClick={() => setSelectedCategory(category)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-[4px] bg-dune-shadow p-7 sm:p-10 transition-colors duration-200 hover:bg-dune-elevated"
            >
              <div>
                <p className="font-editorial text-base italic text-eclipse-gold">
                  {category.divisionLabel}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold tracking-wider text-desert-parchment sm:text-4xl">
                  {category.name}
                </h3>

                <p className="mt-5 text-sm leading-relaxed text-muted-sand sm:text-base">
                  {category.summary}
                </p>

                <p className="mt-4 text-xs text-muted-sand/80">
                  {category.styles.join("  /  ")}
                </p>

                {/* Clean Typographic Metadata — no icon cages or nested boxes */}
                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-hairline-subtle pt-6">
                  <div>
                    <dt className="text-xs text-muted-sand">Formasi</dt>
                    <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                      {category.memberCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-sand">Durasi</dt>
                    <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                      {category.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-sand">Biaya</dt>
                    <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                      {category.registrationFee}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedCategory(category);
                  }}
                  className="inline-flex w-full items-center justify-center rounded-[4px] bg-canyon-umber px-5 py-3.5 text-sm font-semibold text-desert-parchment transition-all duration-150 group-hover:bg-solar-amber group-hover:text-canyon-obsidian active:scale-[0.985]"
                >
                  Lihat Detail &amp; Daftar
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CategoryModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </section>
  );
}
