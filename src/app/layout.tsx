import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Alfar Butcher — Manufaktur Pengolahan Daging Ayam Presisi | Soreang, Bandung",
    template: "%s | Alfar Butcher",
  },
  description:
    "Pabrik manufaktur pengolahan dan pemotongan daging ayam segar & beku (Boneless BSB/BSL, Karkas, Parting, Giling & Marinasi) berbasis rantai dingin di Soreang, Kabupaten Bandung.",
  icons: {
    icon: "/images/logos/logo-circle-red.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${plusJakarta.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
