import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const brand = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-brand",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Untung.in — Kalkulator HPP & Profit Harian UMKM",
  description:
    "Hitung HPP per porsi, tentukan harga jual, dan catat untung bersih harian untuk usaha kecil.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E69B97",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${brand.variable} ${sans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}