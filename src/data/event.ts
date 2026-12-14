export type CategoryId = "group" | "solo";

export interface RegistrationLinks {
  dinusFestUrl: string;
  gformUrl: string;
  juklakUrl: string;
}

export interface RegistrationStepCta {
  stepNumber: string;
  linkKey: keyof RegistrationLinks;
  title: string;
  subtitle: string;
  variant: "primary" | "secondary" | "outline";
}

export interface CompetitionCategory {
  id: CategoryId;
  name: string;
  divisionLabel: string;
  summary: string;
  description: string;
  memberCount: string;
  duration: string;
  registrationFee: string;
  prizePool: string;
  styles: string[];
  requirements: string[];
  links: RegistrationLinks;
}

export interface TimelineMilestone {
  step: string;
  title: string;
  date: string;
  description: string;
}

export interface RecapPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  year: string;
}

export interface EventHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface SocialLink {
  platform: "youtube" | "instagram" | "tiktok";
  label: string;
  handle: string;
  url: string;
}

/**
 * ============================================================================
 * KONFIGURASI TERPUSAT D'MENSION — DANCE FROM UDINUS (DFU)
 * ============================================================================
 * Panitia cukup mengubah teks, tanggal, biaya, foto recap, nomor WhatsApp,
 * serta tautan Website Dinus Fest, Google Form, dan Juklak/Juknis di file ini.
 */
export const EVENT_CONFIG = {
  brand: {
    eventName: "D'MENSION",
    tagline: "Bring The Heat, Own The Beat",
    subtitle: "K-Pop & Modern Dance Competition",
    organizer: "Dance From Udinus",
    organizerShort: "DFU",
    festival: "Dinus Fest 2027",
    university: "Universitas Dian Nuswantoro",
    copyrightYear: "2027",
    heroDescription:
      "Kompetisi K-Pop & Modern Dance persembahan Dance From Udinus (DFU) dalam rangkaian Dinus Fest 2027, Universitas Dian Nuswantoro. Tunjukkan karakter, koreografi, dan energi panggung terbaikmu.",
    aboutTitle: "Panggung K-Pop & Modern Dance di Jantung Dinus Fest 2027",
    aboutParagraphs: [
      "D'MENSION merupakan kompetisi tahunan dari UKM Dance From Udinus (DFU) yang mempertemukan dancer berbakat dari berbagai kota dalam dua divisi utama: Group dan Solo.",
      "Mengusung atmosfer gurun yang membara — Bring The Heat, Own The Beat — tahun ini D'MENSION kembali menghadirkan ruang ekspresi bagi penari K-Pop Dance Cover maupun Modern Dance untuk menguasai panggung dan merebut gelar juara.",
    ],
  },

  assets: {
    heroDesktop: "/images/hero-desktop.jpg",
    heroMobile: "/images/hero-mobile.jpg",
    dfuMark: "/images/logos/dfu-mark.png",
    dfuFull: "/images/logos/dfu-full.png",
    dinusFestLogo: "/images/logos/dinus-fest-2027.png",
  },

  highlights: [
    {
      label: "Tanggal Pelaksanaan",
      value: "Segera Diumumkan",
      detail: "Rangkaian Dinus Fest UDINUS",
    },
    {
      label: "Lokasi Acara",
      value: "UDINUS Semarang",
      detail: "Aula / Gedung Universitas Dian Nuswantoro",
    },
    {
      label: "Divisi Kompetisi",
      value: "Group & Solo",
      detail: "Terbuka untuk K-Pop & Modern Dance",
    },
    {
      label: "Total Hadiah",
      value: "Jutaan Rupiah",
      detail: "Uang Pembinaan, Piala & Sertifikat",
    },
  ] satisfies EventHighlight[],

  /**
   * Tautan pendaftaran utama (dipakai di section Pendaftaran & Ketentuan).
   * Ganti URL di bawah dengan tautan resmi Dinus Fest, Google Form, dan Juklak/Juknis.
   */
  defaultLinks: {
    dinusFestUrl: "https://festival.dinus.ac.id/",
    gformUrl: "https://forms.gle/ganti-dengan-link-gform-dmension",
    juklakUrl: "https://drive.google.com/file/d/ganti-dengan-link-juklak-juknis",
  } satisfies RegistrationLinks,

  /**
   * 3 tombol alur pendaftaran resmi beserta sub-teksnya.
   */
  registrationSteps: [
    {
      stepNumber: "01",
      linkKey: "dinusFestUrl",
      title: "Register Sekarang!",
      subtitle: "daftarkan dirimu terlebih dahulu di website Dinus Fest.",
      variant: "primary",
    },
    {
      stepNumber: "02",
      linkKey: "gformUrl",
      title: "Daftarkan dirimu / tim Sekarang!",
      subtitle: "Pendaftaran selanjutnya lewat Gform.",
      variant: "secondary",
    },
    {
      stepNumber: "03",
      linkKey: "juklakUrl",
      title: "Penjelasan lebih lanjut!",
      subtitle: "juklak & juknis acara",
      variant: "outline",
    },
  ] satisfies RegistrationStepCta[],

  /**
   * Kategori Lomba (Group & Solo).
   * Masing-masing kategori memiliki objek `links` sendiri — bisa disamakan atau
   * dibedakan per kategori jika Google Form / Juklak-nya terpisah.
   */
  categories: [
    {
      id: "group",
      name: "Group",
      divisionLabel: "K-Pop & Modern Dance",
      summary:
        "Kompetisi tim untuk kru K-Pop Dance Cover maupun Modern Dance yang mengutamakan sinkronisasi, formasi, dan kekuatan panggung.",
      description:
        "Divisi Group terbuka bagi tim K-Pop Dance Cover maupun Modern Dance dari pelajar, mahasiswa, hingga umum. Penilaian mencakup sinkronisasi gerakan, penguasaan panggung, kreativitas formasi, musikalitas, serta kostum.",
      memberCount: "3 – 10 orang / tim",
      duration: "Maksimal 5 menit",
      registrationFee: "Rp 150.000 / tim",
      prizePool: "Uang Pembinaan + Piala + E-Sertifikat",
      styles: ["K-Pop Dance Cover", "Modern Dance", "Street & Choreography"],
      requirements: [
        "Wajib melakukan registrasi awal di website resmi Dinus Fest sebelum mengisi Google Form.",
        "Satu tim terdiri dari 3 hingga 10 personel aktif.",
        "Durasi penampilan maksimal 5 menit (sudah termasuk intro & outro).",
        "Audio/musik dikumpulkan dalam format MP3 sesuai jadwal Technical Meeting.",
        "Detail teknis kostum, properti, dan kriteria juri mengikuti dokumen Juklak & Juknis.",
      ],
      links: {
        dinusFestUrl: "https://festival.dinus.ac.id/",
        gformUrl: "https://forms.gle/ganti-dengan-link-gform-group",
        juklakUrl: "https://drive.google.com/file/d/ganti-dengan-link-juklak-juknis",
      },
    },
    {
      id: "solo",
      name: "Solo",
      divisionLabel: "K-Pop & Modern Dance",
      summary:
        "Panggung individu bagi penari K-Pop maupun Modern Dance untuk menampilkan teknik, ekspresi, dan karisma personal secara penuh.",
      description:
        "Divisi Solo dirancang untuk penari individu yang ingin menunjukkan kualitas eksekusi gerak, interpretasi musik, ekspresi panggung, serta orisinalitas performa di hadapan juri dan penonton D'MENSION.",
      memberCount: "1 orang (Individu)",
      duration: "Maksimal 3 menit",
      registrationFee: "Rp 75.000 / peserta",
      prizePool: "Uang Pembinaan + Piala + E-Sertifikat",
      styles: ["K-Pop Dance Cover", "Modern Dance", "Freestyle & Contemporary"],
      requirements: [
        "Wajib melakukan registrasi awal di website resmi Dinus Fest sebelum mengisi Google Form.",
        "Peserta tampil secara individu tanpa penari latar tambahan.",
        "Durasi penampilan maksimal 3 menit (sudah termasuk intro & outro).",
        "Audio/musik dikumpulkan dalam format MP3 sesuai jadwal Technical Meeting.",
        "Ketentuan lengkap penilaian dan tata tertib mengacu pada Juklak & Juknis resmi.",
      ],
      links: {
        dinusFestUrl: "https://festival.dinus.ac.id/",
        gformUrl: "https://forms.gle/ganti-dengan-link-gform-solo",
        juklakUrl: "https://drive.google.com/file/d/ganti-dengan-link-juklak-juknis",
      },
    },
  ] satisfies CompetitionCategory[],

  timeline: [
    {
      step: "01",
      title: "Pendaftaran Dibuka",
      date: "Batch 1 & Batch 2",
      description:
        "Peserta mendaftar terlebih dahulu di website Dinus Fest, lalu melengkapi data tim/solo melalui Google Form.",
    },
    {
      step: "02",
      title: "Penutupan Pendaftaran",
      date: "H-7 Sebelum Acara",
      description:
        "Batas akhir konfirmasi pembayaran, pengumpulan berkas peserta, dan verifikasi kuota kategori.",
    },
    {
      step: "03",
      title: "Technical Meeting",
      date: "H-3 Sebelum Acara",
      description:
        "Pengundian nomor urut tampil, pengumpulan file musik final (MP3), dan pemaparan alur panggung.",
    },
    {
      step: "04",
      title: "Competition Day",
      date: "Dinus Fest UDINUS",
      description:
        "Registrasi ulang venue, penampilan kategori Solo & Group, penjurian, serta pengumuman pemenang.",
    },
  ] satisfies TimelineMilestone[],

  recap: {
    title: "Keasikan D'Mension tahun lalu!",
    description:
      "Pengalaman yang tak terlupakan, bertanding maupun menyaksikan kemeriahan D'Mension sebelumnya yang dinikmati oleh segala kalangan mulai dari remaja hingga dewasa.",
    photos: [
      {
        id: "recap-1",
        src: "/images/recap/recap-1.jpg",
        alt: "Suasana penjurian dan panggung utama D'MENSION",
        caption: "Sesi penjurian ketat bersama juri profesional di panggung D'MENSION.",
        year: "D'MENSION Recap",
      },
      {
        id: "recap-2",
        src: "/images/recap/recap-2.jpg",
        alt: "Antusiasme peserta dan penonton di arena kompetisi",
        caption: "Energi penuh dari penonton dan pendukung tim di venue Dinus Fest.",
        year: "D'MENSION Recap",
      },
      {
        id: "recap-3",
        src: "/images/recap/recap-3.jpg",
        alt: "Penampilan kategori Solo & Duo K-Pop Dance Cover",
        caption: "Eksekusi koreografi tajam pada penampilan panggung K-Pop & Modern.",
        year: "D'MENSION Recap",
      },
      {
        id: "recap-4",
        src: "/images/recap/recap-4.jpg",
        alt: "Aksi formasi kategori Group Dance Competition",
        caption: "Sinkronisasi dan karisma tim Group yang memukau seisi ruangan.",
        year: "D'MENSION Recap",
      },
    ] satisfies RecapPhoto[],
  },

  contact: {
    name: "Panitia D'MENSION (DFU)",
    whatsappNumber: "6281234567890", // Format internasional tanpa tanda +
    whatsappDisplay: "+62 812-3456-7890",
    defaultMessage:
      "Halo panitia D'MENSION DFU! Saya ingin bertanya mengenai pendaftaran lomba dance.",
  },

  footer: {
    projects: [
      "Video Concept on IG Reels",
      "Music Video on YouTube",
      "Dance Competitions",
    ],
    socials: [
      {
        platform: "youtube",
        label: "YouTube",
        handle: "@dancefromudinusofficial4633",
        url: "https://www.youtube.com/@dancefromudinusofficial4633",
      },
      {
        platform: "instagram",
        label: "Instagram",
        handle: "@dancefromudinus_official",
        url: "https://www.instagram.com/dancefromudinus_official",
      },
      {
        platform: "tiktok",
        label: "TikTok",
        handle: "@dfuofficial",
        url: "https://www.tiktok.com/@dfuofficial",
      },
    ] satisfies SocialLink[],
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? EVENT_CONFIG.contact.defaultMessage
  );
  return `https://wa.me/${EVENT_CONFIG.contact.whatsappNumber}?text=${message}`;
}
