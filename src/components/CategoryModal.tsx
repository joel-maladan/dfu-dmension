"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Clock,
  MessageCircle,
  Ticket,
  Trophy,
  Users,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  type CompetitionCategory,
} from "@/data/event";
import { RegistrationActionStack } from "./RegistrationActionStack";

interface CategoryModalProps {
  category: CompetitionCategory | null;
  onClose: () => void;
}

export function CategoryModal({ category, onClose }: CategoryModalProps) {
  useEffect(() => {
    if (!category) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [category, onClose]);

  return (
    <AnimatePresence>
      {category && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-canyon-obsidian/85 backdrop-blur-sm"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[4px] sm:rounded-[4px] border border-hairline-gold bg-dune-shadow shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline-gold bg-canyon-obsidian px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <p className="font-editorial text-base italic text-eclipse-gold">
                  {category.divisionLabel}
                </p>
                <h3
                  id="category-modal-title"
                  className="mt-0.5 font-display text-2xl font-semibold tracking-wide text-desert-parchment sm:text-3xl"
                >
                  Kategori {category.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-[4px] border border-hairline-gold p-2 text-muted-sand transition-colors hover:border-eclipse-gold hover:text-desert-parchment active:scale-[0.96]"
                aria-label="Tutup detail kategori"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-6">
              <p className="text-sm leading-relaxed text-desert-parchment/90 sm:text-base">
                {category.description}
              </p>

              {/* Spec Summary Grid */}
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-hairline-gold bg-hairline-gold sm:grid-cols-2">
                <div className="flex items-start gap-3 bg-canyon-obsidian p-4">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-eclipse-gold" />
                  <div>
                    <p className="text-xs text-muted-sand">Jumlah Anggota</p>
                    <p className="mt-0.5 text-sm font-semibold text-desert-parchment">
                      {category.memberCount}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-canyon-obsidian p-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-eclipse-gold" />
                  <div>
                    <p className="text-xs text-muted-sand">Durasi Tampil</p>
                    <p className="mt-0.5 text-sm font-semibold text-desert-parchment">
                      {category.duration}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-canyon-obsidian p-4">
                  <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-eclipse-gold" />
                  <div>
                    <p className="text-xs text-muted-sand">Biaya Pendaftaran</p>
                    <p className="mt-0.5 text-sm font-semibold text-desert-parchment">
                      {category.registrationFee}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-canyon-obsidian p-4">
                  <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-eclipse-gold" />
                  <div>
                    <p className="text-xs text-muted-sand">Hadiah</p>
                    <p className="mt-0.5 text-sm font-semibold text-desert-parchment">
                      {category.prizePool}
                    </p>
                  </div>
                </div>
              </div>

              {/* Requirements List */}
              <div>
                <h4 className="font-display text-sm font-semibold tracking-wider text-desert-parchment">
                  Ketentuan Utama
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {category.requirements.map((req, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-sand"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-eclipse-gold"
                        aria-hidden="true"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3-Step Registration Buttons for this Category */}
              <div className="border-t border-hairline-gold pt-5">
                <h4 className="font-display text-sm font-semibold tracking-wider text-desert-parchment">
                  Alur Pendaftaran Kategori {category.name}
                </h4>
                <div className="mt-3">
                  <RegistrationActionStack links={category.links} compact />
                </div>
              </div>

              {/* Direct WhatsApp Contact Person */}
              <div className="flex flex-col gap-3 rounded-[4px] border border-hairline-gold bg-canyon-obsidian px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-sand sm:text-sm">
                  Masih ada pertanyaan soal kategori {category.name}?
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Halo panitia D'MENSION DFU! Saya ingin bertanya mengenai kategori ${category.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[4px] border border-hairline-gold px-4 py-2 text-xs font-semibold text-eclipse-gold transition-colors hover:border-eclipse-gold hover:bg-dune-shadow sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hubungi Panitia</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
