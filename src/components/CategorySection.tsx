"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, Ticket, Users } from "lucide-react";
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
      className="relative border-t border-hairline-gold bg-canyon-obsidian py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-wide text-desert-parchment sm:text-3xl lg:text-4xl">
              Daftar Kategori Lomba
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-sand sm:text-base">
              Pilih divisi yang sesuai dengan format penampilanmu — keduanya
              terbuka untuk K-Pop Dance Cover maupun Modern Dance. Klik kartu
              untuk melihat syarat lengkap dan tautan pendaftaran.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori lomba"
            className="inline-flex self-start rounded-[4px] border border-hairline-gold bg-dune-shadow p-1 sm:self-end"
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
                  className={`rounded-[3px] px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-solar-amber text-canyon-obsidian font-semibold"
                      : "text-muted-sand hover:text-desert-parchment"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Category Cards */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? "max-w-2xl" : "md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              onClick={() => setSelectedCategory(category)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-[4px] border border-hairline-gold bg-dune-shadow p-6 sm:p-8 transition-colors duration-200 hover:border-eclipse-gold/60 hover:bg-[#1D110A]"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-hairline-gold pb-5">
                  <div>
                    <p className="font-editorial text-base italic text-eclipse-gold">
                      {category.divisionLabel}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-semibold tracking-wider text-desert-parchment sm:text-4xl">
                      {category.name}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-hairline-gold bg-canyon-obsidian text-eclipse-gold transition-colors duration-150 group-hover:border-solar-amber group-hover:bg-solar-amber group-hover:text-canyon-obsidian">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted-sand sm:text-base">
                  {category.summary}
                </p>

                {/* Key Metadata */}
                <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-hairline-gold pt-5 sm:grid-cols-3">
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-muted-sand">
                      <Users className="h-3.5 w-3.5 text-eclipse-gold" />
                      <span>Formasi</span>
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                      {category.memberCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-muted-sand">
                      <Clock className="h-3.5 w-3.5 text-eclipse-gold" />
                      <span>Durasi</span>
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                      {category.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-muted-sand">
                      <Ticket className="h-3.5 w-3.5 text-eclipse-gold" />
                      <span>Biaya</span>
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                      {category.registrationFee}
                    </dd>
                  </div>
                </dl>

                {/* Style Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.styles.map((style) => (
                    <span
                      key={style}
                      className="rounded-[2px] border border-hairline-gold bg-canyon-obsidian px-2.5 py-1 text-xs text-muted-sand"
                    >
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedCategory(category);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-solar-amber px-5 py-3.5 text-sm font-semibold text-canyon-obsidian transition-all duration-150 hover:bg-eclipse-gold active:scale-[0.985]"
                >
                  <span>Lihat Detail &amp; Daftar</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
