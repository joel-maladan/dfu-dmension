# D'MENSION — Dance From Udinus (DFU)

Landing page resmi **D'MENSION — Bring The Heat, Own The Beat** (*K-Pop & Modern Dance Competition*), diselenggarakan oleh **Dance From Udinus (DFU)** dalam rangkaian **Dinus Fest, Universitas Dian Nuswantoro (UDINUS)**.

## Tech Stack
- **Next.js 16** (App Router + Turbopack)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** & **Lucide React**
- Target Deployment: **Vercel**

## Cara Mengganti Konten & Tautan Pendaftaran
Seluruh teks acara, tanggal, biaya pendaftaran, hadiah, kategori (**Group** & **Solo**), foto recap, nomor WhatsApp panitia, serta tautan **Website Dinus Fest**, **Google Form**, dan **Juklak & Juknis** berada di satu file terpusat:

```text
src/data/event.ts
```

Untuk mengganti foto dokumentasi *"Keasikan D'Mension tahun lalu!"*, cukup timpa file di folder:

```text
public/images/recap/recap-1.jpg
public/images/recap/recap-2.jpg
public/images/recap/recap-3.jpg
public/images/recap/recap-4.jpg
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Build & Deploy ke Vercel

```bash
npm run lint
npm run build
```

Deploy ke Vercel dapat dilakukan dengan:
1. **GitHub → Vercel**: Import repository ini di [vercel.com/new](https://vercel.com/new), lalu klik **Deploy**.
2. **Vercel CLI**: Jalankan `npx vercel` langsung dari direktori project.
