# STEPS — Step-by-Step Implementation Plan (D'MENSION)

Dokumen ini memecah implementasi dari `SPEC.md` menjadi **7 langkah terpisah** agar pengerjaan rapi, terukur, dan mudah diverifikasi di setiap tahap.

---

## Step 1 — Setup Dependencies, Aset Visual, & Design Tokens
**Tujuan**: Menyiapkan fondasi project, aset poster asli, font tipografi, dan variabel warna tema Dune.
- Install `framer-motion` dan `lucide-react` di `D:\06. Kerjaan\dfu-dmension`.
- Salin 2 *key visual* Dune yang sudah di-upload ke folder public:
  - Versi landscape → `public/images/hero-desktop.jpg`
  - Versi portrait → `public/images/hero-mobile.jpg`
- Konfigurasi Google Fonts (`Cinzel`, `Cormorant Garamond`, `Plus Jakarta Sans`) dan SEO/Open Graph metadata di root layout.
- Definisikan palet warna *Editorial Cinema / Dune Poster* (`#0C0704`, `#160D08`, `#F4E8D1`, `#B89F82`, `#E88D2A`, `#F6B64B`, hairline gold) serta dukungan `prefers-reduced-motion` di `globals.css`.
- **Verifikasi Step 1**: Server dev berjalan bersih, font termuat, latar obsidian aktif tanpa error.

---

## Step 2 — Centralized Event Data Module (`src/data/event.ts`)
**Tujuan**: Menyediakan satu sumber data tunggal yang mudah diedit panitia DFU.
- Buat tipe TypeScript dan data terpusat untuk:
  - Info acara D'MENSION & Dinus Fest (judul, tagline, deskripsi, tanggal, lokasi, total hadiah, batas pendaftaran).
  - 2 kategori lomba: **Group** dan **Solo** (masing-masing mencakup K-Pop & Modern Dance, detail jumlah anggota, durasi, biaya, hadiah, ketentuan, serta objek link `dinusFestUrl`, `gformUrl`, `juklakUrl`).
  - Timeline acara (Open Registration → Close Registration → Technical Meeting → Competition Day).
  - 3 tombol resmi alur pendaftaran sesuai copy final (*Register Sekarang!*, *Daftarkan dirimu / tim Sekarang!*, *Penjelasan lebih lanjut!*).
  - Data galeri Recap (*"Keasikan D'Mension tahun lalu!"*) + placeholder visual yang rapi.
  - Identitas DFU (Projects, YouTube, Instagram, TikTok, dan Contact Person WhatsApp).
- **Verifikasi Step 2**: TypeScript compile bersih (`tsc --noEmit`).

---

## Step 3 — DFU Brand Monogram, Sticky Navbar, & Mobile Drawer
**Tujuan**: Membangun navigasi responsif yang menyatu dengan tema Dune.
- Buat komponen SVG monogram **DFU** yang tajam di segala ukuran.
- Buat **Sticky Navbar**:
  - Transparan di posisi paling atas (`scrollY === 0`) agar logo pill di poster Hero tetap bersih.
  - Berubah menjadi dark obsidian blur + garis bawah hairline emas saat di-scroll.
  - Tautan smooth-scroll: `Beranda`, `Tentang`, `Kategori`, `Pendaftaran`, `Recap`, plus tombol ringkas `Daftar`.
- Buat **Mobile Drawer** full-height untuk layar HP dengan tombol buka/tutup yang nyaman diakses.
- **Verifikasi Step 3**: Navigasi mulus di Desktop & Mobile, drawer terbuka/tertutup dengan benar.

---

## Step 4 — Full-Viewport Dune Hero Section
**Tujuan**: Menghadirkan *One Signature Moment* yang dramatis namun tetap bersih dan terbaca.
- Render key visual `hero-desktop.jpg` (landscape) untuk Desktop dan `hero-mobile.jpg` (portrait) untuk Mobile dalam container `100vh`.
- Tambahkan efek atmosfer halus: *subtle breathing glow* di sekitar bulan emas + partikel debu pasir tipis yang ringan (otomatis nonaktif jika `prefers-reduced-motion`).
- Tempatkan deskripsi singkat D'MENSION & 3 tombol navigasi cepat (`Daftar Sekarang`, `Kategori Lomba`, `Ketentuan & Detail Acara`) di bagian bawah dengan gradasi gelap halus sehingga judul poster *"D'MENSION"* dan bulan emas tidak tertutup.
- **Verifikasi Step 4**: Cek tampilan Desktop (`1440x900`) & Mobile (`390x844`), pastikan poster utuh dan CTA kontras tinggi.

---

## Step 5 — Tentang D'MENSION, Filter Kategori (`Group` & `Solo`), & Modal Detail
**Tujuan**: Menyajikan informasi lomba dan detail kategori secara interaktif dan bebas clutter.
- Bangun section **Tentang D'MENSION & Info Acara** (narasi DFU/Dinus Fest + strip highlight tanggal, lokasi, format, hadiah).
- Bangun section **Daftar Kategori Lomba**:
  - Tombol filter `Semua` / `Group` / `Solo` dengan indikator aktif Solar Amber.
  - 2 kartu editorial besar bergaya *Architectural Sharp* (**Group** & **Solo**).
- Bangun **Modal Detail Kategori**:
  - Terbuka saat kartu diklik; tertutup via tombol `X`, klik backdrop, atau tombol `Esc`.
  - Menampilkan syarat lengkap, durasi, biaya, hadiah, tombol WhatsApp Panitia, dan **3 tombol alur pendaftaran ber-subteks** khusus kategori tersebut.
- **Verifikasi Step 5**: Filter bekerja akurat, modal terbuka/tertutup mulus, seluruh link & subteks tampil sesuai spec.

---

## Step 6 — Ketentuan & Alur Pendaftaran, Galeri Recap + Lightbox, & Footer DFU
**Tujuan**: Melengkapi seluruh alur halaman hingga bagian bawah secara konsisten.
- Bangun section **Ketentuan, Timeline, & Alur Pendaftaran**:
  - Timeline berurutan (1–4) + 3 tombol resmi ber-subteks:
    1. `Register Sekarang!` — *"daftarkan dirimu terlebih dahulu di website Dinus Fest."*
    2. `Daftarkan dirimu / tim Sekarang!` — *"Pendaftaran selanjutnya lewat Gform."*
    3. `Penjelasan lebih lanjut!` — *"juklak & juknis acara"*
- Bangun section **Recap (*"Keasikan D'Mension tahun lalu!"*)**:
  - Grid galeri dokumentasi responsif (2 kolom mobile, 4 kolom desktop).
  - **Lightbox** fullscreen saat foto diklik (navigasi Next/Prev + `Esc`).
- Bangun **Footer DFU (Dark Dune)**:
  - Logo DFU, daftar Projects (`Video Concept on IG Reels`, `Music Video on YouTube`, `Dance Competitions`), tautan YouTube/Instagram/TikTok, dan tombol Contact Person WhatsApp.
- **Verifikasi Step 6**: Semua section tersambung mulus, Lightbox dan seluruh tautan eksternal berfungsi.

---

## Step 7 — Visual QA (Desktop & Mobile), Production Build, & Kesiapan Vercel
**Tujuan**: Memastikan kualitas *anti-slop*, performa optimal, dan nol error sebelum deploy.
- Jalankan `npm run lint` dan `npm run build` hingga lolos tanpa error/warning kritis.
- Inspeksi visual langsung di browser pada ukuran Desktop (`1440x900`) dan Mobile (`390x844`):
  - Periksa hierarki tipografi, kontras teks, jarak antar section, dan konsistensi tema Dune.
  - Uji seluruh interaksi (navbar scroll, mobile drawer, filter kategori, modal detail, lightbox recap).
- Berikan panduan singkat untuk mengganti placeholder di `src/data/event.ts` dan deploy ke **Vercel** (via GitHub atau Vercel CLI).
