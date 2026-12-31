import { ArrowUpRight, Mail, MapPin, Phone, Store } from "lucide-react";
import Link from "next/link";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0d1f2a] text-white">
      <div className="bg-cold-grid pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#e31e24]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/logos/logo-square-red.png"
                alt="Alfar Butcher"
                className="h-12 w-auto rounded-lg"
              />
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight">
                  ALFAR <span className="text-[#e31e24]">BUTCHER</span>
                </p>
                <p className="text-xs text-white/60">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              Pabrik pengolahan dan pemotongan daging ayam segar/beku berbasis
              rantai dingin di{" "}
              <strong className="text-white">{siteConfig.locationShort}</strong>
              , melayani pasokan presisi untuk Modern Trade, HoReCa, Katering,
              dan ekosistem ritel {siteConfig.foodmart.name}.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={siteConfig.plant3dUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/14"
              >
                <span>Tur Pabrik 3D</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#e31e24]" />
              </a>
              <a
                href={siteConfig.foodmart.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/14"
              >
                <Store className="h-3.5 w-3.5 text-white/75" />
                <span>{siteConfig.foodmart.name}</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Perusahaan
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="hover:text-white transition">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-white transition">
                  Katalog Produk
                </Link>
              </li>
              <li>
                <Link
                  href="/fasilitas-produksi"
                  className="hover:text-white transition"
                >
                  Fasilitas &amp; Cold Chain
                </Link>
              </li>
              <li>
                <Link href="/kemitraan" className="hover:text-white transition">
                  Kemitraan B2B
                </Link>
              </li>
            </ul>
          </div>

          {/* Layanan */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Solusi Pasokan
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>Boneless Dada &amp; Paha (BSB / BSL)</li>
              <li>Karkas &amp; Ayam Potong 8 / 10</li>
              <li>Parting Sayap, Middle Wing &amp; Ceker</li>
              <li>Daging Giling &amp; Marinasi Siap Masak</li>
              <li>Custom Cut &amp; Maklon HoReCa</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Kontak Pabrik
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e31e24]" />
                <span>{siteConfig.addressFull}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#e31e24]" />
                <a
                  href={buildWhatsappUrl(
                    "Halo Alfar Butcher, saya ingin menanyakan suplai daging ayam B2B.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#e31e24]" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white transition"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-white/50">
          <p>
            © {year} {siteConfig.brandName} · {siteConfig.locationShort}. All
            rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.erpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition"
            >
              Portal Internal ERP
            </a>
            <span>·</span>
            <Link href="/kontak" className="hover:text-white/80 transition">
              Hubungi Sales B2B
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
