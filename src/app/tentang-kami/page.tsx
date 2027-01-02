import { ArrowRight, ArrowUpRight, Check, Cpu, Scale, ShieldCheck, Snowflake, Store } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { PageVisual } from "@/components/PageVisual";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Profil Alfar Butcher, pabrik pengolahan daging ayam di Soreang, Kabupaten Bandung.",
};

const VALUES = [
  { icon: Scale, title: "Presisi Gramasi", description: "Timbangan terverifikasi dan pencatatan digital." },
  { icon: Snowflake, title: "Rantai Dingin", description: "Kontrol suhu dari bahan baku sampai penyimpanan." },
  { icon: ShieldCheck, title: "Higiene & Halal", description: "SOP sanitasi dan komitmen terhadap keamanan pangan." },
  { icon: Cpu, title: "Traceability", description: "SPK, bobot, dan stok tercatat dalam ERP internal." },
];

export default function TentangKamiPage() {
  return (
    <div className="inner-page">
      <section className="inner-hero">
        <div className="inner-container grid items-center gap-4 md:grid-cols-[1.4fr_.6fr] lg:gap-8">
          <Reveal>
            <h1 className="inner-title">Tentang <span className="brand-gradient-text">Alfar Butcher.</span></h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base text-[#1b3b4b]/85">Manufaktur daging ayam di Soreang, Bandung, dengan keahlian butcher, rantai dingin, dan produksi digital.</p>
            <Link href="/fasilitas-produksi" className="mt-4 inline-flex items-center gap-2 rounded-xl brand-red px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c1151b]">Lihat Fasilitas & Tur 3D <ArrowRight className="size-4" /></Link>
          </Reveal>
          <Reveal delay={0.08} className="hidden md:block">
            <PageVisual id="about-page-shape" image="/images/landing/boneless-preparation.webp" alt="Persiapan daging ayam segar" />
          </Reveal>
        </div>
      </section>

      <section className="inner-container pb-5 pt-2 sm:pb-6 sm:pt-3">
        <div className="grid gap-3 lg:grid-cols-[1.02fr_1fr]">
          <Reveal className="relative isolate flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#0d1f2a] p-5 text-white sm:p-7">
            <img src="/images/landing/poultry-production.webp" alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-[66%_center]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d1f2a] via-[#0d1f2a]/90 to-[#0d1f2a]/35" />
            <img src="/images/logos/logo-circle-red.png" alt="Alfar Butcher" className="size-12 object-contain" />
            <div className="mt-8 max-w-sm">
              <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">Mitra manufaktur yang andal.</h2>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">Transparansi bobot, keamanan pangan, dan inovasi rantai pasok digital.</p>
            </div>
          </Reveal>
          <StaggerGroup className="grid grid-cols-2 gap-3">
            {[
              { value: siteConfig.stats.dailyCapacity, label: "Kapasitas olah harian", surface: "brand-wash text-[#111d24]" },
              { value: siteConfig.stats.activeSkus, label: "Varian produk", surface: "brand-dark text-white" },
              { value: siteConfig.stats.gramasiTolerance, label: "Toleransi gramasi", surface: "bg-gradient-to-br from-[#e31e24] to-[#c1151b] text-white" },
              { value: siteConfig.stats.coldStorageTemp, label: "Suhu cold storage", surface: "brand-wash text-[#111d24]" },
            ].map(({ value, label, surface }) => (
              <StaggerItem key={label} className={`flex min-h-[107px] flex-col justify-center rounded-[24px] p-4 sm:p-5 ${surface}`}>
                <p className="font-display text-2xl font-extrabold tracking-tight tabular-nums sm:text-[40px]">{value}</p>
                <p className="mt-1 text-xs opacity-80 sm:text-sm">{label}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
        <Reveal className="mt-3 grid gap-4 rounded-[24px] border border-[#1b3b4b]/10 brand-card p-4 sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <ul className="flex flex-col gap-3 text-sm font-medium text-[#1b3b4b] sm:flex-row sm:flex-wrap sm:gap-x-5">
            {["Potongan segar & beku", "Kesegaran melalui ABF & cold storage", "Ritel harian Alfar Foodmart"].map((item) => (
              <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 rounded-full bg-[#e31e24] p-0.5 text-white" />{item}</li>
            ))}
          </ul>
          <a href={siteConfig.foodmart.linktreeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#e31e24] hover:text-[#c1151b]"><Store className="size-4" /> Alfar Foodmart <ArrowUpRight className="size-4" /></a>
        </Reveal>
      </section>

      <section className="inner-container pt-2 pb-9 sm:pt-3 sm:pb-12">
        <Reveal className="mb-4 sm:mb-5"><h2 className="inner-heading">Empat pilar kerja kami.</h2></Reveal>
        <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <StaggerItem key={title} className="rounded-2xl border border-[#1b3b4b]/10 brand-card p-4 shadow-sm"><Icon className="size-6 text-[#e31e24]" /><h3 className="mt-2 font-display font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-[#1b3b4b]/80">{description}</p></StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-5 grid gap-3 rounded-[24px] brand-wash p-4 sm:grid-cols-3 sm:p-5">
          {siteConfig.certifications.map((cert) => (
            <div key={cert.code} className="px-2 py-2"><p className="text-xs font-bold text-[#e31e24]">{cert.code}</p><h3 className="mt-2 text-sm font-bold">{cert.title}</h3><p className="mt-1 text-xs leading-relaxed text-[#1b3b4b]/75">{cert.detail}</p></div>
          ))}
        </div>
      </section>
    </div>
  );
}
