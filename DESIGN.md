# DESIGN.md — D'MENSION Exhibition & Editorial Redesign

> **Visual Reference**: Museum Exhibition & Editorial Presentation (`ART — Chronicle / TOUCH THE ETERNITY / OUR TEAM`)  
> **Color Lock**: 100% mempertahankan palet warna Dune/Sahara yang sudah ada (tanpa mengubah warna).  
> **Scope Adjustments**:
> 1. Mengadaptasi komposisi editorial/exhibition berkarakter monumen tipografi, *staggered photography*, dan *asymmetric negative space*.
> 2. **Menghapus** section `Ketentuan, Timeline & Alur Pendaftaran` dari halaman utama (3 tombol alur resmi Dinus Fest → GForm → Juklak & Juknis tetap tersedia utuh di **Modal Detail Kategori**, plus pintasan langsung Juklak di Hero).
> 3. **Dokumentasi (*Keasikan D'Mension tahun lalu!*) dibuat dinamis**: dapat bergeser otomatis secara halus (*continuous filmstrip marquee* yang jeda saat di-hover), bisa di-scroll/geser kanan-kiri manual, dilengkapi tombol panah bundar *Prev / Next*, dan tetap membuka Lightbox saat diklik.

---

## 1. Color System (Locked — Tidak Berubah)

Seluruh warna dipertahankan persis dari sistem Dune sebelumnya agar 100% menyatu dengan *key visual* bulan emas:

| Token | Hex / Value | Peran dalam Gaya Exhibition Editorial |
| :--- | :--- | :--- |
| `--canyon-obsidian` | `#0C0704` | Kanvas gelap utama seluruh halaman (pengganti latar hitam museum di referensi) |
| `--dune-shadow` | `#150D08` | Permukaan modal detail & tombol sekunder halus |
| `--dune-elevated` | `#1E120B` | State hover permukaan halus |
| `--canyon-umber` | `#2A160C` | Aksen tombol sekunder tahap pendaftaran |
| `--desert-parchment` | `#F4E8D1` | Tinta tipografi monumen display (`Cinzel`) & teks utama |
| `--muted-sand` | `#AE977C` | Catatan tepi kecil (*margin annotations*), deskripsi, & metadata |
| `--solar-amber` | `#E88D2A` | Aksen primer terkunci (tombol CTA utama, indikator tab aktif) |
| `--eclipse-gold` | `#F6B64B` | Aksen editorial miring (`Cormorant Garamond`), highlight halus |
| `--hairline-subtle` | `rgba(244, 232, 209, 0.10)` | Garis horizontal tipis khas katalog pameran |

---

## 2. Typography & Scale (Monumental Serif + Whisper-Quiet Micro Copy)

Mengadopsi kontras skala ekstrem dari referensi (*raksasa sculptural serif* berpadu *catatan editorial berukuran mikro*):

- **Monumental Display (`Cinzel`)**:
  - Skala raksasa: `clamp(3.25rem, 11vw, 8.75rem)`, `leading-[0.9]`, `tracking-[0.04em]`.
  - Dipakai untuk komposisi statement pameran (`BRING` / `THE HEAT` / `OWN THE BEAT`, judul besar `D'MENSION`, serta judul divisi `GROUP` / `SOLO`).
- **Editorial Serif (`Cormorant Garamond`)**:
  - Dipakai untuk sub-judul puitis seperti *"Chronicle"* pada referensi (misal: *"K-Pop & Modern Dance"*, *"Keasikan D'Mension tahun lalu!"*).
- **Micro Annotations & Functional UI (`Plus Jakarta Sans`)**:
  - Catatan tepi kiri berukuran kecil (`11px–12px`, `text-muted-sand`, *lowercase* tenang seperti `explore divisions`, `dfu archives` di referensi — BUKAN eyebrow ALL-CAPS generik).
  - Body text (`14px–15px`, maksimal `60ch`) dan tombol yang tegas dan mudah dibaca di mobile.

---

## 3. Spatial & Anti-Slop Rules

1. **Zero Boxed Cards**: Tidak ada kartu berkotak stroke maupun kartu bulat generik. Konten berdiri langsung di atas kanvas `#0C0704` dengan struktur ruang kosong (*generous negative space*) dan garis horizontal tipis (`1px solid rgba(244,232,209,0.10)`).
2. **Overlapping & Staggered Photography**: Foto tidak selalu dijajar rata seperti grid katalog e-commerce — pada bagian Manifesto & Kategori, foto tampil dengan komposisi bertingkat (*staggered vertical frames* dan satu bingkai miring ringan `rotate-[-5deg]` yang menumpuk tipografi besar, persis seperti komposisi `ART` di referensi).
3. **One Circular Accent Control**: Mengadaptasi tombol bundar `>` di referensi untuk kontrol navigasi *Prev / Next* galeri dokumentasi (tetap memakai warna `#F4E8D1` / `#E88D2A` dari palet Dune).
4. **Motion with Purpose**:
   - Hero mempertahankan *subtle golden glow* & debu pasir halus.
   - Galeri dokumentasi bergerak halus secara horizontal (*infinite marquee* atau auto-scroll halus), otomatis berhenti saat pointer di atasnya atau saat pengguna menggeser manual, dan berhenti total jika `prefers-reduced-motion` aktif.

---

## 4. Revised Page Architecture (5 Sections)

Section **Ketentuan, Timeline & Alur Pendaftaran** dihapus sepenuhnya dari halaman utama.

```text
+-----------------------------------------------------------------------+
| [TOPBAR EXHIBITION]                                                   |
| [DFU Mark] D'MENSION     k-pop & modern — dinus fest 2027   [Daftar]  |
+-----------------------------------------------------------------------+
| [01. HERO COVER — 100svh]                                             |
| Full Dune Key Visual (Desktop landscape / Mobile portrait)            |
| Bottom Editorial Bar:                                                 |
| Intro singkat D'MENSION          [ Daftar Sekarang ]  [ Juklak PDF ]  |
+-----------------------------------------------------------------------+
| [02. EDITORIAL MANIFESTO & ABOUT — Terinspirasi "ART" & "TOUCH THE"]  |
|                                                                       |
|  dance from udinus              Narasi singkat D'MENSION & Dinus Fest |
|                                                                       |
|           D'MENSION  <-- 1 foto panggung miring ringan melayang       |
|                                                                       |
|               K-Pop & Modern  (Cormorant Garamond)                    |
|          ───●───────────●───────────●───   (strip fakta singkat)      |
|             UDINUS      Group & Solo   Jutaan Rupiah                  |
|                                                                       |
|  [Foto Vertikal 1]  [Foto Vertikal 2 (offset bawah)]                  |
|  BRING                                                                |
|       THE HEAT                   OWN THE BEAT                         |
|                                                                       |
|  Logo Resmi: [DFU Full]  |  [Dinus Fest 2027]                         |
+-----------------------------------------------------------------------+
| [03. DAFTAR KATEGORI — Terinspirasi "The team / OUR TEAM"]            |
|  Filter underline minimalis:  Semua   Group   Solo                    |
|                                                                       |
|  Kiri (Daftar Editorial bergaris tipis)  |  Kanan (Monumental Type    |
|  ──────────────────────────────────────  |  + Foto Overlap Diagonal)  |
|  GROUP                                   |                            |
|  3–10 orang · Maks 5 menit · Rp 150rb   |       D A N C E            |
|  [ Buka Detail & Pendaftaran ]           |        S T A G E           |
|  ──────────────────────────────────────  |  (tertimpa 3 foto panggung |
|  SOLO                                    |   berjenjang diagonal)     |
|  1 orang · Maks 3 menit · Rp 75rb       |                            |
|  [ Buka Detail & Pendaftaran ]           |                            |
|                                                                       |
|  *Klik GROUP / SOLO -> Buka Modal Detail berisi syarat + 3 tombol     |
|   resmi (Register Dinus Fest -> GForm -> Juklak & Juknis) + WA        |
+-----------------------------------------------------------------------+
| [04. DOKUMENTASI DINAMIS — "Keasikan D'Mension tahun lalu!"]          |
|  Header editorial + tombol panah bundar (<) (>)                       |
|                                                                       |
|  <=== [ Foto 1 ] [ Foto 2 ] [ Foto 3 ] [ Foto 4 ] [ Foto 1 ] ===>     |
|  • Auto-sliding marquee halus (pause saat hover / drag)               |
|  • Bisa scroll/swipe kanan-kiri manual di desktop & mobile            |
|  • Klik foto mana saja -> Lightbox fullscreen                         |
+-----------------------------------------------------------------------+
| [05. EXHIBITION FOOTER — Dark Dune]                                   |
|  [DFU Full] | [Dinus Fest 2027]  |  Projects  |  Social Platforms     |
|  + Contact Person WhatsApp                                            |
+-----------------------------------------------------------------------+
```

---

## 5. Detail Interaksi Dokumentasi Dinamis (`RecapSection`)

Agar dokumentasi terasa hidup namun tetap nyaman dikontrol pengguna:
1. **Auto-Scroll Halus**: Strip foto bergeser perlahan ke kiri secara mulus (`requestAnimationFrame` scroll loop pada container `overflow-x-auto` dengan track diduplikasi untuk loop mulus) — **sehingga auto-animasi DAN scroll/swipe jari manual (mobile/trackpad) bekerja bersamaan tanpa saling bentrok!**
2. **Pause on Interaction**: Saat cursor diarahkan ke strip foto (`onMouseEnter`), saat pengguna menyentuh/menggeser (`onTouchStart` / `onPointerDown`), atau saat Lightbox terbuka, pergeseran otomatis langsung berhenti halus.
3. **Kontrol Panah Bundar (`<` / `>`)**: Tombol bundar bergaya katalog referensi untuk menggeser satu kartu ke kiri/kanan secara instan (`smooth scrollBy`).
4. **Reduced Motion**: Jika sistem pengguna mengaktifkan `prefers-reduced-motion`, auto-scroll dimatikan dan pengguna tetap bisa menggeser manual dengan tombol panah atau swipe.

---

## 6. Navigasi & Akses Pendaftaran Setelah Section Ketentuan Dihapus

Karena section `Ketentuan, Timeline & Alur Pendaftaran` dihapus:
- **Navbar**: `Beranda`, `Tentang`, `Kategori`, `Dokumentasi`, + tombol `Daftar Sekarang` (scroll ke `#kategori`).
- **Hero**:
  - Tombol primer `Daftar Sekarang` → scroll ke `#kategori`.
  - Tombol sekunder `Juklak & Juknis` → langsung membuka tautan dokumen Juklak & Juknis resmi (`EVENT_CONFIG.defaultLinks.juklakUrl`) di tab baru.
- **Modal Detail Kategori (`Group` & `Solo`)**: Tetap menjadi pusat informasi lengkap (syarat, durasi, biaya, hadiah, tombol WhatsApp Panitia) serta menampilkan **3 tombol resmi ber-subteks**:
  1. **Register Sekarang!** — *"daftarkan dirimu terlebih dahulu di website Dinus Fest."*
  2. **Daftarkan dirimu / tim Sekarang!** — *"Pendaftaran selanjutnya lewat Gform."*
  3. **Penjelasan lebih lanjut!** — *"juklak & juknis acara"*

---

## 7. Checklist Eksekusi Setelah Approval

1. Perbarui `Navbar.tsx` (tampilan exhibition topbar + hapus link `Pendaftaran`).
2. Perbarui `HeroSection.tsx` (tombol sekunder langsung ke `Juklak & Juknis`).
3. Rombak `AboutSection.tsx` menjadi komposisi monumental *Exhibition Manifesto* (tipografi raksasa `D'MENSION` + foto miring melayang + strip fakta horizontal + 2 foto vertikal bertingkat + `BRING / THE HEAT / OWN THE BEAT` + logo resmi DFU & Dinus Fest 2027).
4. Rombak `CategorySection.tsx` ke gaya *Exhibition Index* (daftar `GROUP` & `SOLO` bergaris tipis editorial + komposisi tipografi & foto diagonal di sisi kanan; tetap terhubung penuh ke `CategoryModal`).
5. Hapus `RegistrationSection.tsx` dari `page.tsx` dan hapus file tidak terpakai.
6. Rombak `RecapSection.tsx` menjadi galeri dokumentasi dinamis (auto-slide halus + manual horizontal scroll/swipe + tombol panah bundar + Lightbox).
7. Verifikasi visual di Desktop (`1440×900`) & Mobile (`390×844`), `npm run lint` & `npm run build`, lalu commit & push ke `https://github.com/joel-maladan/dfu-dmension`.
