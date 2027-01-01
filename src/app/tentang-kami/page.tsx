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
        <div className="inner-container grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="inner-eyebrow">Tentang Alfar Butcher</p>
            <h1 className="inner-title mt-4">Kualitas yang tumbuh bersama bisnis Anda<span className="text-[#e31e24]">.</span></h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#1b3b4b]/85">Berbasis di Soreang, Bandung, kami menggabungkan keahlian butcher, fasilitas rantai dingin, dan sistem produksi digital untuk pasokan ayam yang konsisten.</p>
            <Link href="/fasilitas-produksi" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#e31e24] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c1151b]">Lihat Fasilitas & Tur 3D <ArrowRight className="size-4" /></Link>
          </Reveal>
          <Reveal delay={0.08}>
            <PageVisual id="about-page-shape" image="/images/landing/boneless-preparation.webp" alt="Ilustrasi persiapan daging ayam segar">
              <span className="absolute right-5 top-4 rounded-md bg-[#0d1f2a]/70 px-2 py-1 text-[10px] text-white">Ilustrasi produk</span>
            </PageVisual>
          </Reveal>
        </div>
      </section>

      <section className="inner-container py-4">
        <StaggerGroup className="grid grid-cols-2 gap-5 rounded-[24px] bg-[#1b3b4b]/7 p-5 sm:grid-cols-4 sm:p-7">
          {[
            [siteConfig.stats.dailyCapacity, "Kapasitas olah harian"],
            [siteConfig.stats.activeSkus, "Varian produk"],
            [siteConfig.stats.gramasiTolerance, "Toleransi gramasi"],
            [siteConfig.stats.coldStorageTemp, "Suhu cold storage"],
          ].map(([value, label]) => (
            <StaggerItem key={label} className="text-center"><p className="font-display text-2xl font-extrabold sm:text-3xl">{value}</p><p className="mt-1 text-xs text-[#1b3b4b]/80">{label}</p></StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="inner-container grid items-center gap-8 py-12 md:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-[#1b3b4b] p-8 text-white sm:p-10">
          <div aria-hidden="true" className="bg-cold-grid absolute inset-0 opacity-30" />
          <div className="relative flex min-h-56 flex-col items-center justify-center gap-5 text-center">
            <img src="/images/logos/logo-circle-red.png" alt="Alfar Butcher" className="size-24 object-contain" />
            <p className="font-display text-2xl font-extrabold">Alfar Butcher</p>
            <p className="text-sm text-white/75">{siteConfig.locationShort}</p>
          </div>
        </Reveal>
        <Reveal>
          <p className="inner-eyebrow">Visi & Misi</p>
          <h2 className="inner-heading mt-3">Mitra manufaktur yang andal.</h2>
          <p className="mt-3 leading-relaxed text-[#1b3b4b]/80">Mengutamakan transparansi bobot, keamanan pangan, dan inovasi rantai pasok digital di Jawa Barat.</p>
          <ul className="mt-5 space-y-3 text-sm text-[#1b3b4b]">
            {["Potongan segar dan beku sesuai kebutuhan bisnis", "Menjaga kesegaran melalui ABF dan cold storage", "Mendukung ritel harian melalui Alfar Foodmart"].map((item) => (
              <li key={item} className="flex items-start gap-2.5"><Check className="mt-0.5 size-4 shrink-0 rounded-full bg-[#e31e24] p-0.5 text-white" />{item}</li>
            ))}
          </ul>
          <a href={siteConfig.foodmart.linktreeUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#e31e24] hover:text-[#c1151b]"><Store className="size-4" /> Alfar Foodmart <ArrowUpRight className="size-4" /></a>
        </Reveal>
      </section>

      <section className="inner-container pb-12 sm:pb-16">
        <Reveal className="mb-6"><h2 className="inner-heading">Empat pilar kerja kami.</h2></Reveal>
        <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <StaggerItem key={title} className="rounded-2xl border border-[#1b3b4b]/10 p-5 shadow-sm"><Icon className="size-6 text-[#e31e24]" /><h3 className="mt-3 font-display font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-[#1b3b4b]/80">{description}</p></StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-8 grid gap-3 rounded-[24px] bg-[#f8f7f4] p-5 sm:grid-cols-3 sm:p-7">
          {siteConfig.certifications.map((cert) => (
            <div key={cert.code} className="px-2 py-2"><p className="text-xs font-bold text-[#e31e24]">{cert.code}</p><h3 className="mt-2 text-sm font-bold">{cert.title}</h3><p className="mt-1 text-xs leading-relaxed text-[#1b3b4b]/75">{cert.detail}</p></div>
          ))}
        </div>
      </section>
    </div>
  );
}
