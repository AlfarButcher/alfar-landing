import { ArrowUpRight, Mail, MapPin, Phone, Store } from "lucide-react";
import Link from "next/link";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/produk", label: "Katalog Produk" },
  { href: "/fasilitas-produksi", label: "Fasilitas & Cold Chain" },
  { href: "/kemitraan", label: "Kemitraan B2B" },
];

const linkStyle = "inline-flex items-center gap-1.5 text-sm text-white/80 transition hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-curve relative isolate overflow-hidden rounded-t-[28px] text-white sm:rounded-t-[40px]">
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-7 pb-5 sm:px-8 sm:pt-9 lg:px-10">
        <div className="grid items-center gap-6 text-center lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
          <nav aria-label="Navigasi footer" className="order-2 grid grid-cols-2 justify-items-center gap-x-4 gap-y-3 lg:order-1 lg:justify-items-start lg:text-left">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className={linkStyle}>{item.label}</Link>
            ))}
            <Link href="/kontak" className={linkStyle}>Hubungi Sales B2B <ArrowUpRight className="size-3.5" /></Link>
          </nav>

          <div className="order-1 flex flex-col items-center lg:order-2">
            <Link href="/" aria-label="Alfar Butcher — Beranda" className="relative flex size-20 items-center justify-center rounded-full bg-white shadow-lg shadow-black/20 ring-1 ring-white/30 ring-offset-6 ring-offset-[#1b3b4b] transition hover:scale-105 sm:size-24">
              <img src="/images/logos/logo-circle-duotone.png" alt="Alfar Butcher" className="size-16 object-contain sm:size-20" />
            </Link>
            <p className="mt-4 font-display text-xl font-extrabold tracking-tight">ALFAR <span className="text-[#ff7478]">BUTCHER</span></p>
            <p className="mt-1 text-xs text-white/75">Soreang, Bandung</p>
          </div>

          <div className="order-3 flex flex-col items-center gap-3 lg:items-end lg:text-right">
            <div className="flex items-center justify-center gap-2">
              <a aria-label="Email Alfar Butcher" href={`mailto:${siteConfig.email}`} className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white transition hover:bg-white/20"><Mail className="size-4" /></a>
              <a aria-label="WhatsApp Sales B2B" href={buildWhatsappUrl("Halo Alfar Butcher, saya ingin menanyakan suplai daging ayam B2B.")} target="_blank" rel="noopener noreferrer" className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white transition hover:bg-white/20"><Phone className="size-4" /></a>
              <a aria-label="Alfar Foodmart" href={siteConfig.foodmart.linktreeUrl} target="_blank" rel="noopener noreferrer" className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white transition hover:bg-white/20"><Store className="size-4" /></a>
              <a aria-label="Lokasi Alfar Butcher" href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white transition hover:bg-white/20"><MapPin className="size-4" /></a>
            </div>
            <a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>Tur Pabrik 3D <ArrowUpRight className="size-3.5" /></a>
            <a href={siteConfig.erpUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>Portal Internal ERP <ArrowUpRight className="size-3.5" /></a>
          </div>
        </div>

        <div className="relative mt-6 flex items-center justify-center gap-3 text-center text-[11px] text-white/65">
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" />
          <p>© {year} Alfar Butcher. All rights reserved.</p>
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" />
        </div>
      </div>
      <div aria-hidden="true" className="h-1 bg-gradient-to-r from-[#e31e24] via-[#c1151b] to-[#e31e24]" />
    </footer>
  );
}
