"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle, X } from "lucide-react";
import {
  buildWhatsAppUrl,
  EVENT_CONFIG,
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
            className="fixed inset-0 bg-black/82 backdrop-blur-sm"
          />

          {/* Borderless Tonal Cinema Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[4px] sm:rounded-[4px] bg-dune-shadow shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline-subtle px-6 py-5 sm:px-8 sm:py-6">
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
                className="rounded-[4px] p-2 text-muted-sand transition-colors hover:bg-dune-elevated hover:text-desert-parchment active:scale-[0.96]"
                aria-label="Tutup detail kategori"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-7">
              <p className="text-sm leading-relaxed text-desert-parchment/90 sm:text-base">
                {category.description}
              </p>

              {/* Clean Recessed Spec Block — zero wireframe cell borders */}
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-[4px] bg-canyon-obsidian/70 p-5">
                <div>
                  <dt className="text-xs text-muted-sand">Jumlah Anggota</dt>
                  <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                    {category.memberCount}
                  </dd>
                  {category.extraMemberNote && (
                    <dd className="mt-1 text-xs text-muted-sand">
                      {category.extraMemberNote}
                    </dd>
                  )}
                </div>
                <div>
                  <dt className="text-xs text-muted-sand">Durasi Tampil</dt>
                  <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                    {category.duration}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-sand">Biaya Pendaftaran</dt>
                  <dd className="mt-1 text-sm font-semibold text-eclipse-gold">
                    {category.registrationFee}
                  </dd>
                  <dd className="mt-1 text-xs text-muted-sand">
                    {category.feeNote}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-sand">Kategori Juara</dt>
                  <dd className="mt-1 text-sm font-semibold text-desert-parchment">
                    {category.prizePool}
                  </dd>
                </div>
              </dl>

              {/* Schedule & Official Payment Info */}
              <div className="grid grid-cols-1 gap-4 rounded-[4px] border border-hairline-subtle bg-canyon-obsidian/45 p-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-xs font-semibold tracking-wider text-eclipse-gold uppercase">
                    Jadwal Pelaksanaan
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-muted-sand">
                    <li>
                      <span className="font-semibold text-desert-parchment">
                        {EVENT_CONFIG.schedule.technicalMeeting.label}:
                      </span>{" "}
                      {EVENT_CONFIG.schedule.technicalMeeting.date},{" "}
                      {EVENT_CONFIG.schedule.technicalMeeting.time} (
                      {EVENT_CONFIG.schedule.technicalMeeting.venue})
                    </li>
                    <li>
                      <span className="font-semibold text-desert-parchment">
                        {EVENT_CONFIG.schedule.competitionDay.label}:
                      </span>{" "}
                      {EVENT_CONFIG.schedule.competitionDay.date},{" "}
                      {EVENT_CONFIG.schedule.competitionDay.time} di{" "}
                      {EVENT_CONFIG.schedule.competitionDay.venue}
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-xs font-semibold tracking-wider text-eclipse-gold uppercase">
                    Metode Pembayaran
                  </h4>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-sand">
                    <span className="font-semibold text-desert-parchment">
                      {EVENT_CONFIG.payment.bankName} a.n.{" "}
                      {EVENT_CONFIG.payment.accountName}
                    </span>
                    <br />
                    No. Rek:{" "}
                    <span className="font-semibold tabular-nums text-desert-parchment">
                      {EVENT_CONFIG.payment.accountNumber}
                    </span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-sand">
                    Tambahkan kode validasi{" "}
                    <span className="font-semibold text-eclipse-gold">
                      {EVENT_CONFIG.payment.validationCode}
                    </span>{" "}
                    di akhir nominal ({category.registrationFee}). Simpan bukti
                    transaksi dan unggah ke Google Drive panitia.
                  </p>
                </div>
              </div>

              {/* Requirements List */}
              <div>
                <h4 className="font-display text-sm font-semibold tracking-wider text-desert-parchment">
                  Ketentuan Utama
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {category.requirements.map((req, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-sand"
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

              {/* 3-Step Registration Buttons */}
              <div className="border-t border-hairline-subtle pt-6">
                <h4 className="font-display text-sm font-semibold tracking-wider text-desert-parchment">
                  Alur Pendaftaran Kategori {category.name}
                </h4>
                <div className="mt-3.5">
                  <RegistrationActionStack links={category.links} compact />
                </div>
              </div>

              {/* Understated Direct WhatsApp Row — 2 Contact Persons */}
              <div className="flex flex-col gap-3 border-t border-hairline-subtle pt-5">
                <p className="text-xs text-muted-sand sm:text-sm">
                  Masih ada pertanyaan soal kategori {category.name}? Hubungi
                  panitia via WhatsApp:
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                  {EVENT_CONFIG.contact.persons.map((person) => (
                    <a
                      key={person.id}
                      href={buildWhatsAppUrl(person.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-eclipse-gold transition-colors hover:text-desert-parchment"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {person.label} ({person.whatsappDisplay})
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
