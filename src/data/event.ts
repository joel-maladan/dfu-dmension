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
  extraMemberNote: string | null;
  duration: string;
  registrationFee: string;
  feeNote: string;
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

export interface ContactPerson {
  id: string;
  label: string;
  whatsappNumber: string;
  whatsappDisplay: string;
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
    theme: "Sahara: Dune Awakening",
    tagline: "Bring The Heat, Own The Beat",
    subtitle: "K-Pop & Modern Dance Competition",
    organizer: "Dance From Udinus",
    organizerShort: "DFU",
    festival: "Dinus Fest 2027",
    university: "Universitas Dian Nuswantoro",
    copyrightYear: "2027",
    heroDescription:
      "merupakan kompetisi K-Pop Dance Cover & Modern Dance yang diselenggarakan oleh DANCE FROM UDINUS (DFU) dalam rangkaian acara Dinus Fest 2027, Universitas Dian Nuswantoro.",
    aboutTitle: "Panggung K-Pop & Modern Dance di Jantung Dinus Fest 2027",
    aboutParagraphs: [
      "D'MENSION merupakan kompetisi tahunan dari UKM Dance From Udinus (DFU) yang terbuka bagi siswa-siswi SMA/SMK/MA dan masyarakat umum dalam dua kategori: Group Cover dan Solo Cover.",
      "Mengusung tema Sahara: Dune Awakening dengan tagline Bring The Heat, Own The Beat, kompetisi ini memadukan lanskap gurun yang membara dengan atmosfer futuristik penuh tantangan — menghadirkan arena bagi peserta untuk menguasai panggung GOR USSC pada 24 Januari 2027.",
    ],
  },

  assets: {
    heroDesktop: "/images/hero-desktop.webp",
    heroMobile: "/images/hero-mobile.jpg",
    dfuMark: "/images/logos/dfu-mark.png",
    dfuFull: "/images/logos/dfu-full.png",
    dinusFestLogo: "/images/logos/dinus-fest-2027.png",
  },

  highlights: [
    {
      label: "Tanggal Lomba",
      value: "24 Januari 2027",
      detail: "Minggu, 10.00 WIB – selesai (TM: 17 Jan 2027)",
    },
    {
      label: "Lokasi Acara",
      value: "GOR USSC",
      detail: "Udinus Satria Sport Center, Semarang",
    },
    {
      label: "Kategori Lomba",
      value: "Group & Solo",
      detail: "K-Pop Dance Cover & Modern Dance",
    },
    {
      label: "Technical Meeting",
      value: "17 Januari 2027",
      detail: "16.00 WIB – selesai via Google Meet (kondisional)",
    },
  ] satisfies EventHighlight[],

  schedule: {
    technicalMeeting: {
      label: "Technical Meeting",
      date: "Minggu, 17 Januari 2027",
      time: "16.00 WIB – selesai",
      venue: "Via Google Meet (kondisional)",
    },
    competitionDay: {
      label: "Hari Perlombaan",
      date: "Minggu, 24 Januari 2027",
      time: "10.00 WIB – selesai",
      venue: "GOR USSC (Udinus Satria Sport Center)",
    },
  },

  payment: {
    bankName: "Bank Jateng",
    accountName: "Kemahasiswaan UDINUS",
    accountNumber: "3-099-07026-8",
    validationCode: "23",
    extraMemberFee: "Rp 15.000 / orang",
    note: 'Transfer ke rekening Bank Jateng Kemahasiswaan UDINUS (3-099-07026-8) dengan menambahkan angka 23 di akhir nominal sebagai kode validasi acara "D\'MENSION – DFU: Move and Show Competition". Simpan bukti transaksi dan unggah ke Google Drive yang disediakan.',
    refundPolicy:
      "Pembatalan sebelum Technical Meeting mendapat refund 50%; pembatalan setelah Technical Meeting tidak mendapat refund.",
  },

  /**
   * Tautan pendaftaran utama (dipakai di section Pendaftaran & Ketentuan).
   * Ganti URL di bawah dengan tautan resmi Dinus Fest, Google Form, dan Juklak/Juknis.
   */
  defaultLinks: {
    dinusFestUrl: "https://festival.dinus.ac.id/",
    gformUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdpvYXAvNxeKyAviFNuIy05rxAP7GV3eyxtvzgFsGlxwleyRA/viewform",
    juklakUrl:
      "https://drive.google.com/file/d/1aBZQDDTtH6z-ZFvRopcCqVlXXrVNPmvc/view?usp=drive_link",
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
      divisionLabel: "K-Pop Dance Cover & Modern Dance",
      summary:
        "Kompetisi tim (3–10 orang) untuk K-Pop Dance Cover maupun Modern Dance, terbuka bagi siswa-siswi SMA/SMK/MA dan masyarakat umum.",
      description:
        "Kategori Group Cover terbuka bagi siswa-siswi SMA/SMK/MA dan masyarakat umum (boleh campuran laki-laki & perempuan serta cross gender dance). Penilaian mencakup Performance (Idolling, Power, Detail-Teknik, Kekompakan), Preparation (Make-Up & Costume), dan Creativity (Concept-Visual, Element of Surprise, Creativity of Modern Choreography).",
      memberCount: "3 – 10 orang / tim",
      extraMemberNote: "Tambahan member (>10 orang): +Rp 15.000 / orang",
      duration: "3 – 7 menit",
      registrationFee: "Rp 150.023 / tim",
      feeNote: "Termasuk kode validasi [23]",
      prizePool: "Juara 1, 2, 3, Judge's Favorite & Best Costume",
      styles: ["K-Pop Dance Cover", "Modern Dance", "Street & Choreography"],
      requirements: [
        "Terbuka bagi siswa-siswi SMA/SMK/MA dan masyarakat umum yang telah mendaftar di website Dinus Fest (festival.dinus.ac.id) serta melunasi biaya administrasi.",
        "Minimal 3 orang dan maksimal 10 orang per grup (boleh campuran laki-laki & perempuan serta cross gender dance). Penambahan member dikenakan biaya Rp 15.000 / orang.",
        "Durasi penampilan 3 – 7 menit. Dianjurkan menambah dance break bergaya modern dance; penggabungan lagu K-Pop hanya diperbolehkan dari artist yang sama.",
        "Kostum wajib sopan sesuai lingkungan kampus UDINUS (tidak terlalu terbuka seperti hotpants mendekati selangkangan / atasan terlalu terbuka, dan tanpa unsur SARA).",
        "Dilarang menggunakan Element of Surprise (EoS) yang berbahaya, senjata tajam, atau mengotori panggung (cairan, api, confetti). Pelanggaran dikenakan pengurangan 5 poin/pelanggaran.",
        "Pembatalan sebelum Technical Meeting (Minggu, 17 Jan 2027) mendapat refund 50%; setelah Technical Meeting tidak ada refund.",
      ],
      links: {
        dinusFestUrl: "https://festival.dinus.ac.id/",
        gformUrl:
          "https://docs.google.com/forms/d/e/1FAIpQLSdpvYXAvNxeKyAviFNuIy05rxAP7GV3eyxtvzgFsGlxwleyRA/viewform",
        juklakUrl:
          "https://drive.google.com/file/d/1aBZQDDTtH6z-ZFvRopcCqVlXXrVNPmvc/view?usp=drive_link",
      },
    },
    {
      id: "solo",
      name: "Solo",
      divisionLabel: "K-Pop Dance Cover & Modern Dance",
      summary:
        "Panggung individu untuk K-Pop Dance Cover maupun Modern Dance, terbuka bagi siswa-siswi SMA/SMK/MA dan masyarakat umum.",
      description:
        "Kategori Solo Cover terbuka bagi siswa-siswi SMA/SMK/MA dan masyarakat umum (diperbolehkan cross gender dance). Penilaian mencakup Performance (Idolling, Power, Detail-Teknik), Preparation (Make-Up & Costume), serta Creativity (Concept-Visual, Element of Surprise, Creativity of Modern Choreography).",
      memberCount: "1 orang (Individu)",
      extraMemberNote: null,
      duration: "3 – 5 menit",
      registrationFee: "Rp 80.023 / peserta",
      feeNote: "Termasuk kode validasi [23]",
      prizePool: "Juara 1, 2, 3, Judge's Favorite & Best Costume",
      styles: ["K-Pop Dance Cover", "Modern Dance", "Freestyle & Contemporary"],
      requirements: [
        "Terbuka bagi siswa-siswi SMA/SMK/MA dan masyarakat umum yang telah mendaftar di website Dinus Fest (festival.dinus.ac.id) serta melunasi biaya administrasi.",
        "Berjumlah 1 orang peserta dan diperbolehkan melakukan cross gender dance.",
        "Durasi penampilan 3 – 5 menit. Dianjurkan menambah dance break bergaya modern dance; penggabungan lagu K-Pop hanya diperbolehkan dari artist yang sama.",
        "Kostum wajib sopan sesuai lingkungan kampus UDINUS (tidak terlalu terbuka seperti hotpants mendekati selangkangan / atasan terlalu terbuka, dan tanpa unsur SARA).",
        "Dilarang menggunakan Element of Surprise (EoS) yang berbahaya, senjata tajam, atau mengotori panggung (cairan, api, confetti). Pelanggaran dikenakan pengurangan 5 poin/pelanggaran.",
        "Pembatalan sebelum Technical Meeting (Minggu, 17 Jan 2027) mendapat refund 50%; setelah Technical Meeting tidak ada refund.",
      ],
      links: {
        dinusFestUrl: "https://festival.dinus.ac.id/",
        gformUrl:
          "https://docs.google.com/forms/d/e/1FAIpQLSdpvYXAvNxeKyAviFNuIy05rxAP7GV3eyxtvzgFsGlxwleyRA/viewform",
        juklakUrl:
          "https://drive.google.com/file/d/1aBZQDDTtH6z-ZFvRopcCqVlXXrVNPmvc/view?usp=drive_link",
      },
    },
  ] satisfies CompetitionCategory[],

  timeline: [
    {
      step: "01",
      title: "Pendaftaran & Pembayaran",
      date: "Website Dinus Fest & GForm",
      description:
        "Daftar sesuai kategori di festival.dinus.ac.id, transfer biaya pendaftaran (Group Rp 150.023 / Solo Rp 80.023) ke Bank Jateng Kemahasiswaan UDINUS, lalu lengkapi GForm.",
    },
    {
      step: "02",
      title: "Technical Meeting",
      date: "Minggu, 17 Januari 2027",
      description:
        "Pukul 16.00 WIB – selesai via Google Meet (kondisional). Pemaparan teknis lomba, alur panggung, dan info terbaru di grup peserta.",
    },
    {
      step: "03",
      title: "Competition Day",
      date: "Minggu, 24 Januari 2027",
      description:
        "Pukul 10.00 WIB – selesai di GOR USSC (Udinus Satria Sport Center). Penampilan kategori Solo & Group Cover, penjurian, serta pengumuman pemenang.",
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
        alt: "Penampilan energik tim Group di panggung utama D'MENSION",
        caption: "Aksi panggung penuh tenaga dari tim peserta di depan backdrop utama D'MENSION.",
        year: "D'MENSION Recap",
      },
      {
        id: "recap-2",
        src: "/images/recap/recap-2.jpg",
        alt: "Antusiasme peserta dan penonton di arena kompetisi",
        caption: "Energi penuh dan sorak semangat penonton serta pendukung tim di venue Dinus Fest.",
        year: "D'MENSION Recap",
      },
      {
        id: "recap-5",
        src: "/images/recap/recap-5.jpeg",
        alt: "Momen kebersamaan peserta, MC, dan panitia D'MENSION",
        caption: "Kebersamaan peserta bersama MC dan panitia Dance From Udinus di atas panggung.",
        year: "D'MENSION Recap",
      },
      {
        id: "recap-6",
        src: "/images/recap/recap-6.jpeg",
        alt: "Formasi pembuka kru peserta D'MENSION",
        caption: "Detik-detik penuh fokus saat formasi pembuka tim kategori Group di panggung D'MENSION.",
        year: "D'MENSION Recap",
      },
      {
        id: "recap-7",
        src: "/images/recap/recap-7.jpeg",
        alt: "Kemeriahan sesi Random Play Dance di UDINUS Satria Sport Center",
        caption: "Keseruan sesi Random Play Dance yang diikuti seluruh peserta dan penonton.",
        year: "D'MENSION Recap",
      },
      {
        id: "recap-8",
        src: "/images/recap/recap-8.jpeg",
        alt: "Koreografi kompak kru dance berkostum putih di D'MENSION",
        caption: "Koreografi sinkron dan ekspresif di arena UDINUS Satria Sport Center.",
        year: "D'MENSION Recap",
      },
    ] satisfies RecapPhoto[],
  },

  contact: {
    name: "Panitia D'MENSION (DFU)",
    defaultMessage:
      "Halo panitia D'MENSION DFU! Saya ingin bertanya mengenai pendaftaran lomba dance.",
    persons: [
      {
        id: "cp-1",
        label: "Rifa",
        whatsappNumber: "6287780646505",
        whatsappDisplay: "087780646505",
      },
      {
        id: "cp-2",
        label: "Amanda",
        whatsappNumber: "6281229502433",
        whatsappDisplay: "081229502433",
      },
    ] satisfies ContactPerson[],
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
        handle: "DanceFromUdinus",
        url: "https://www.youtube.com/@dancefromudinusofficial",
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
        handle: "@dfuofficial_",
        url: "https://www.tiktok.com/@dfuofficial_",
      },
    ] satisfies SocialLink[],
  },
} as const;

export function buildWhatsAppUrl(
  whatsappNumber: string = EVENT_CONFIG.contact.persons[0].whatsappNumber,
  customMessage?: string
): string {
  if (!customMessage) {
    return `https://wa.me/${whatsappNumber}`;
  }
  const message = encodeURIComponent(customMessage);
  return `https://wa.me/${whatsappNumber}?text=${message}`;
}
