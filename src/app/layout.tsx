import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0C0704",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dfu-dmension.vercel.app"
  ),
  title: "D'MENSION — Bring The Heat, Own The Beat | Dance From Udinus",
  description:
    "Kompetisi K-Pop & Modern Dance oleh Dance From Udinus (DFU) dalam rangkaian Dinus Fest, Universitas Dian Nuswantoro. Daftar kategori Group & Solo sekarang.",
  keywords: [
    "D'MENSION",
    "Dance From Udinus",
    "DFU",
    "Dinus Fest",
    "UDINUS",
    "K-Pop Dance Competition",
    "Modern Dance Competition",
    "Semarang",
  ],
  openGraph: {
    title: "D'MENSION — Bring The Heat, Own The Beat",
    description:
      "Kompetisi K-Pop & Modern Dance oleh Dance From Udinus (DFU) dalam rangkaian Dinus Fest, Universitas Dian Nuswantoro.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/hero-desktop.webp",
        width: 1920,
        height: 1080,
        alt: "D'MENSION — Bring The Heat, Own The Beat | Dance From Udinus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "D'MENSION — Bring The Heat, Own The Beat",
    description:
      "Kompetisi K-Pop & Modern Dance persembahan Dance From Udinus (DFU) — Dinus Fest UDINUS.",
    images: ["/images/hero-desktop.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${cinzel.variable} ${cormorant.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-canyon-obsidian text-desert-parchment font-sans selection:bg-solar-amber selection:text-canyon-obsidian overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
