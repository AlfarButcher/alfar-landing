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
        <StaggerGroup className="grid grid-cols-2 gap-5 rounded-[24px] brand-metric p-4 sm:grid-cols-4 sm:p-5">
          {[
            [siteConfig.stats.dailyCapacity, "Kapasitas olah harian"],
            [siteConfig.stats.activeSkus, "Varian produk"],
            [siteConfig.stats.gramasiTolerance, "Toleransi gramasi"],
            [siteConfig.stats.coldStorageTemp, "Suhu cold storage"],
          ].map(([value, label]) => (
            <StaggerItem key={label} className="text-center"><p className="font-display text-2xl font-extrabold sm:text-[38px] tracking-tight">{value}</p><p className="mt-1 text-xs text-white/80">{label}</p></StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="inner-container pb-5 pt-2 sm:pb-6 sm:pt-3">
        <Reveal className="grid gap-5 rounded-[24px] brand-wash p-5 md:grid-cols-[1fr_1.1fr] md:items-center sm:p-6">
          <div>
            <h2 className="inner-heading">Mitra manufaktur yang andal.</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#1b3b4b]/80">Transparansi bobot, keamanan pangan, dan inovasi rantai pasok digital.</p>
          </div>
          <div>
            <ul className="space-y-2 text-sm text-[#1b3b4b]">
              {["Potongan segar dan beku sesuai kebutuhan bisnis", "Kesegaran melalui ABF dan cold storage", "Ritel harian melalui Alfar Foodmart"].map((item) => (
                <li key={item} className="flex items-start gap-2.5"><Check className="mt-0.5 size-4 shrink-0 rounded-full bg-[#e31e24] p-0.5 text-white" />{item}</li>
              ))}
            </ul>
            <a href={siteConfig.foodmart.linktreeUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#e31e24] hover:text-[#c1151b]"><Store className="size-4" /> Alfar Foodmart <ArrowUpRight className="size-4" /></a>
          </div>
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
