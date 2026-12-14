# SPEC — D'MENSION Landing Page (Dance From Udinus)

## Problem Statement

Dance From Udinus (DFU) menyelenggarakan kompetisi **D'MENSION (K-Pop & Modern Dance Competition)** dalam rangkaian **Dinus Fest, Universitas Dian Nuswantoro (UDINUS)** dengan identitas tema baru bernuansa **Sahara / Dune (*"BRING THE HEAT, OWN THE BEAT"*)**.

Saat ini calon peserta belum memiliki pusat informasi daring yang:
- Menampilkan identitas visual Dune secara konsisten dan menarik di perangkat desktop maupun mobile.
- Menjelaskan perbedaan kategori lomba (**Group** dan **Solo**) beserta syarat, durasi, biaya pendaftaran, dan hadiah secara terstruktur.
- Memandu alur pendaftaran dua tahap yang spesifik (mendaftar terlebih dahulu di **website Dinus Fest**, lalu melanjutkan pendaftaran via **Google Form**) serta akses cepat ke dokumen **Juklak & Juknis**.
- Memudahkan panitia memperbarui teks, jadwal, foto dokumentasi, dan tautan pendaftaran tanpa perlu mengedit struktur kode UI.

---

## Solution

Membangun sebuah **Single-Page Landing Page** responsif bertema **Editorial Cinema / Dune Poster** yang di-deploy ke **Vercel**.

Pengunjung langsung disambut *key visual* penuh bertema Dune (versi landscape untuk desktop, versi portrait untuk mobile) dengan navigasi cepat di bagian bawah. Melalui satu alur gulir yang rapi, pengunjung dapat mengenal acara, memfilter dan membuka modal detail kategori **Group** dan **Solo**, mengikuti 3 langkah resmi pendaftaran (**Website Dinus Fest → Google Form → Juklak & Juknis**), menelusuri galeri recap *"Keasikan D'Mension tahun lalu!"* dengan Lightbox, serta menghubungi panitia maupun mengakses kanal sosial media DFU di footer bertema gelap gurun. Seluruh data acara dikelola melalui satu modul konfigurasi terpusat.

---

## User Stories

1. As a prospective participant on desktop, I want to see the full widescreen Dune key visual immediately upon opening the site without the poster title or golden moon being covered by text, so that I feel the heat and prestige of D'MENSION right away.
2. As a prospective participant on mobile, I want the hero cover to automatically display the vertical portrait Dune key visual, so that the artwork fits my phone screen naturally without awkward cropping.
3. As a visitor, I want a sticky navigation bar that stays transparent at the top of the hero and transitions into a dark blurred bar on scroll, so that I can jump to any section at any time without blocking the poster's top logos.
4. As a mobile visitor, I want a slide-over navigation drawer, so that I can easily reach every section and registration shortcut with one thumb.
5. As a visitor at the hero section, I want three quick-action buttons (`Daftar Sekarang`, `Kategori Lomba`, and `Ketentuan & Detail Acara`), so that I can immediately jump to the part of the page most relevant to me.
6. As a prospective participant, I want an overview section explaining D'MENSION, Dance From Udinus (DFU), Dinus Fest, and key event highlights (date, venue, prize pool, registration deadline), so that I can verify when and where the competition takes place.
7. As a prospective participant, I want to filter the competition categories using simple filter buttons (`Semua`, `Group`, `Solo`) without an unnecessary search bar, so that I can focus immediately on the division I plan to enter.
8. As a prospective participant, I want two bold editorial category cards for **Group** and **Solo** (each covering K-Pop & Modern Dance), so that the options feel clear, prestigious, and uncluttered.
9. As a prospective participant, I want to click a category card to open a detailed category modal showing member limits, performance duration, registration fee, prizes, and key rules, so that I can review all requirements before registering.
10. As a prospective participant inside the category modal, I want three clearly labeled action buttons with explanatory subtext — `Register Sekarang!` (*daftarkan dirimu terlebih dahulu di website Dinus Fest.*), `Daftarkan dirimu / tim Sekarang!` (*Pendaftaran selanjutnya lewat Gform.*), and `Penjelasan lebih lanjut!` (*juklak & juknis acara*) — so that I never miss the mandatory Dinus Fest first step.
11. As a prospective participant, I want to close the category modal by clicking the close button, clicking the backdrop, or pressing `Escape`, so that returning to the page feels effortless.
12. As a prospective participant, I want a dedicated registration & rules section displaying the competition timeline alongside the same three official registration action buttons, so that I can access the registration flow directly from the page without opening a modal.
13. As a prospective participant with specific questions, I want a direct WhatsApp Contact Person button inside both the category modal and the footer, so that I can message the DFU committee in one tap.
14. As a visitor curious about the competition atmosphere, I want to browse the *"Keasikan D'Mension tahun lalu!"* recap photo gallery, so that I can see the energy and scale of previous editions.
15. As a visitor viewing the recap gallery, I want to click any photo to open a fullscreen Lightbox with next/previous navigation and keyboard support, so that I can inspect the stage moments clearly.
16. As a visitor at the bottom of the page, I want a Dark Dune DFU footer listing Dance From Udinus projects (`Video Concept on IG Reels`, `Music Video on YouTube`, `Dance Competitions`) and official links to YouTube, Instagram, and TikTok, so that I can explore DFU's other work and follow their updates.
17. As a visitor sensitive to motion, I want background animations to respect my system's reduced-motion setting, so that the site remains comfortable to read and use.
18. As a DFU committee member, I want all event dates, fees, rules, recap photos, WhatsApp contacts, and Dinus Fest/GForm/Juklak links stored in one centralized data configuration module, so that I can update everything before launch without editing UI components.
19. As a DFU committee member, I want each category (`Group` and `Solo`) to support either shared or separate GForm and Juklak URLs, so that the registration structure adapts easily if the committee splits forms per category.
20. As a DFU committee member sharing the website link on Instagram or WhatsApp, I want proper page title, description, and Open Graph metadata, so that shared links display an attractive preview.

---

## Implementation Decisions

- **Application Architecture**: Build as a Single-Page Application on Next.js App Router (TypeScript + Tailwind CSS v4 + Framer Motion) ready for zero-config Vercel deployment.
- **Centralized Event Data Module**: Create a single data configuration module holding all event metadata, highlight stats, timeline milestones, the two competition categories (`Group` and `Solo`) with per-category `dinusFestUrl`, `gformUrl`, and `juklakUrl`, recap photo entries, DFU projects, social links, and WhatsApp contact info. Populate initially with realistic placeholder copy/links while using the two real uploaded Dune key visuals.
- **Visual Direction (*Editorial Cinema / Dune Poster*)**:
  - Maintain a unified dark desert palette across the entire page including the footer: Canyon Obsidian (`#0C0704`), Dune Shadow (`#160D08`), Canyon Umber (`#2A140A`), Desert Parchment (`#F4E8D1`), Muted Sand (`#B89F82`), Solar Amber (`#E88D2A`), Eclipse Gold (`#F6B64B`), and Hairline Gold (`rgba(246, 182, 75, 0.22)`).
  - Pair `Cinzel` (primary display headings aligned with the poster) and `Cormorant Garamond` (editorial italic accents) with `Plus Jakarta Sans` (body copy, buttons, and metadata) loaded via Google Fonts in the root layout.
  - Use *Architectural Sharp* geometry (`2px–6px` border radius, matte obsidian surfaces, 1px hairline gold rules, high-contrast solid Solar Amber primary CTAs) and avoid generic SaaS rounded-card chrome, repetitive ALL-CAPS eyebrow labels, or unsequenced numbering.
- **Motion Strategy (*One Signature Moment + Responsive Micro-motion*)**:
  - Concentrate ambient motion in the Hero (subtle golden eclipse breathing glow and lightweight floating sand dust particles).
  - Keep content sections calm and immediate; reserve interactive transitions for category filtering, modal open/close, mobile drawer, and gallery Lightbox, while honoring `prefers-reduced-motion`.
- **Responsive Hero Composition**:
  - Render the landscape Dune key visual on desktop breakpoints and the portrait Dune key visual on mobile breakpoints inside a full-viewport (`100vh`) hero.
  - Anchor the short D'MENSION intro copy and three quick-navigation buttons at the bottom over a smooth dark bottom-up gradient so the artwork's title and golden moon remain unobstructed.
- **UI Modules**:
  - Navigation module (sticky header + mobile drawer + DFU vector monogram)
  - Hero module (responsive key visuals + ambient Dune layer + bottom CTA bar)
  - About & Event Highlights module
  - Category Filter & Editorial Cards module + Accessible Category Detail Modal (focus-friendly, `Escape`/backdrop dismiss, 3-step registration buttons + WhatsApp button)
  - Registration Flow & Timeline module (exact 3-button copy & subtext for Dinus Fest, GForm, and Juklak/Juknis)
  - Recap Gallery & Lightbox module
  - Dark Dune DFU Footer module

---

## Testing Decisions

- **Testing Philosophy**: Verify external user-facing behavior and visual integrity rather than internal React state, hook implementations, or Tailwind utility class names.
- **Primary Testing Seams (Highest Level)**:
  1. **Rendered Browser Seam (Desktop `1440x900` & Mobile `390x844`)**: Verify end-to-end visual layout and interactive flows on the running application — Hero artwork framing (desktop vs mobile), sticky navbar transition & mobile drawer open/close, category filter switching (`Semua` / `Group` / `Solo`), Category Detail Modal open/display/close (including all 3 registration links and WhatsApp link), Registration section 3-button copy & link targets, and Recap Lightbox open/navigate/close.
  2. **Production Build & Type-Safety Seam**: Run production Next.js build and lint checks to verify zero TypeScript, ESLint, or bundling errors before Vercel deployment.
- **Prior Art**: The repository is a fresh Next.js 16.5.1 starter with no existing unit test harness; browser-level visual/behavioral verification plus `next build` + `eslint` serve as the minimal, highest-leverage testing seams.

---

## Out of Scope

- Backend database, user authentication, or in-app registration form submission (registration is handled externally via Website Dinus Fest and Google Form).
- Full-text search bar (explicitly replaced by `Semua / Group / Solo` category filter buttons).
- Admin CMS dashboard (content updates are handled via the centralized data configuration module).
- Multi-page routing (explicitly scoped as a Single-Page Landing Page with modal detail).
- Automated GitHub repository creation or live Vercel domain configuration until the user requests deployment.

---

## Further Notes

- The three official registration buttons must preserve the exact user-specified Indonesian copy and subtext:
  1. **Register Sekarang!** — *"daftarkan dirimu terlebih dahulu di website Dinus Fest."*
  2. **Daftarkan dirimu / tim Sekarang!** — *"Pendaftaran selanjutnya lewat Gform."*
  3. **Penjelasan lebih lanjut!** — *"juklak & juknis acara"*
- Step-by-step execution milestones are separated into `STEPS.md` in the same project directory so each phase can be built and verified incrementally.
- Note: No external issue tracker (e.g., GitHub Issues / Linear) is connected yet; once a repository is linked, this spec can be published directly as an issue with the `ready-for-agent` label.
