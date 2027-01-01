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

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1b3b4b]/10 bg-white text-[#111d24]">
      <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/images/logos/logo-square-red.png" alt="Alfar Butcher" className="size-11 shrink-0 rounded-lg object-contain" />
            <div>
              <p className="font-display text-sm font-extrabold">ALFAR <span className="text-[#e31e24]">BUTCHER</span></p>
              <p className="mt-1 text-xs text-[#1b3b4b]/75">Soreang, Bandung</p>
            </div>
          </div>
          <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-[#1b3b4b]">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[#e31e24]">{item.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a aria-label="Email Alfar Butcher" href={`mailto:${siteConfig.email}`} className="rounded-full p-2 text-[#1b3b4b] transition hover:bg-[#e31e24]/8 hover:text-[#e31e24]"><Mail className="size-4" /></a>
            <a aria-label="WhatsApp Sales B2B" href={buildWhatsappUrl("Halo Alfar Butcher, saya ingin menanyakan suplai daging ayam B2B.")} target="_blank" rel="noopener noreferrer" className="rounded-full p-2 text-[#1b3b4b] transition hover:bg-[#e31e24]/8 hover:text-[#e31e24]"><Phone className="size-4" /></a>
            <a aria-label="Alfar Foodmart" href={siteConfig.foodmart.linktreeUrl} target="_blank" rel="noopener noreferrer" className="rounded-full p-2 text-[#1b3b4b] transition hover:bg-[#e31e24]/8 hover:text-[#e31e24]"><Store className="size-4" /></a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#1b3b4b]/10 pt-5 text-xs text-[#1b3b4b]/75 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© {year} Alfar Butcher. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 transition hover:text-[#e31e24]"><MapPin className="size-3.5" /> Lokasi</a>
            <a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 transition hover:text-[#e31e24]">Tur Pabrik 3D <ArrowUpRight className="size-3" /></a>
            <a href={siteConfig.erpUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#e31e24]">Portal Internal ERP</a>
            <Link href="/kontak" className="transition hover:text-[#e31e24]">Hubungi Sales B2B</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
