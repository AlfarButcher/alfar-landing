import { ArrowUpRight, Box, Check, ClipboardCheck, PackageCheck, Scale, ShieldCheck, Snowflake } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { PageVisual } from "@/components/PageVisual";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Fasilitas & Standar Produksi",
  description: "Fasilitas pabrik Alfar Butcher di Soreang, Bandung dan tur layout pabrik 3D.",
};

const ZONES = [
  { icon: ClipboardCheck, title: "Penerimaan & QC Fresh", temp: "0°C – 4°C", description: "Penimbangan, uji kadar air, verifikasi kesegaran, dan Tally Supplier." },
  { icon: Scale, title: "Cutting & Gramasi", temp: "10°C – 12°C", description: "Boneless, parting, dan gramasi presisi ±5 gr dengan kartu media." },
  { icon: Snowflake, title: "Air Blast Freezer (ABF 1–3)", temp: "−35°C", description: "Pembekuan cepat untuk menjaga kualitas daging dan menekan drip loss." },
  { icon: PackageCheck, title: "Ruang Packing", temp: "10°C – 12°C", description: "Pengemasan retail dan curah B2B dengan label batch dan tanggal produksi." },
  { icon: Snowflake, title: "Cold Storage (CS 1 & CS 2)", temp: "−18°C", description: "Penyimpanan bahan baku dan produk jadi dengan pelacakan stok serta QC rutin." },
];

export default function FasilitasProduksiPage() {
  return (
    <div className="inner-page">
      <section className="inner-hero">
        <div className="inner-container grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="inner-eyebrow">Fasilitas Rantai Dingin</p>
            <h1 className="inner-title mt-4">Terjaga di setiap tahap produksi<span className="text-[#e31e24]">.</span></h1>
            <p className="mt-4 text-base leading-relaxed text-[#1b3b4b]/85">Alur pengolahan satu arah, suhu terkontrol, dan ketertelusuran digital untuk mendukung keamanan pangan.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-[#e31e24] px-5 py-3 text-sm font-semibold text-white hover:bg-[#c1151b]"><Box className="size-4" /> Buka Tur Layout Pabrik 3D <ArrowUpRight className="size-4" /></a>
              <Link href="/kontak" className="inline-flex items-center rounded-2xl border border-[#1b3b4b]/20 px-5 py-3 text-sm font-semibold hover:border-[#e31e24] hover:text-[#e31e24]">Jadwalkan Kunjungan Pabrik</Link>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <PageVisual id="facility-page-shape" image="/images/landing/poultry-production.webp" alt="Ilustrasi fasilitas pengolahan daging ayam">
              <span className="absolute right-5 top-4 rounded-md bg-[#0d1f2a]/75 px-2 py-1 text-[10px] text-white">Ilustrasi produksi</span>
            </PageVisual>
          </Reveal>
        </div>
      </section>

      <section className="inner-container py-7 sm:py-10">
        <Reveal className="mb-6"><p className="inner-eyebrow">Zona Pengolahan</p><h2 className="inner-heading mt-3">Lima zona rantai dingin.</h2></Reveal>
        <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ZONES.map(({ icon: Icon, title, temp, description }, index) => (
            <StaggerItem key={title} className="rounded-[22px] border border-[#1b3b4b]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between"><span className="flex size-11 items-center justify-center rounded-xl bg-[#e31e24]/8 text-[#e31e24]"><Icon className="size-5" /></span><span className="text-xs font-medium text-[#1b3b4b]/65">Zona 0{index + 1}</span></div>
              <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#1b3b4b]">{temp}</p>
              <h3 className="mt-1 font-display font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1b3b4b]/80">{description}</p>
            </StaggerItem>
          ))}
          <StaggerItem className="rounded-[22px] bg-[#1b3b4b] p-5 text-white">
            <ShieldCheck className="size-7 text-white" /><h3 className="mt-4 font-display text-lg font-bold">Quality Assurance</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              {["Verifikasi kadar air dan bobot netto", "QC sample rutin di cold storage", "Monitoring bobot fresh hingga ABF Out"].map((item) => <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0" />{item}</li>)}
            </ul>
          </StaggerItem>
        </StaggerGroup>
      </section>

      <section className="inner-container pb-12 sm:pb-16">
        <Reveal className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0d1f2a] to-[#1b3b4b] p-7 text-white sm:p-10">
          <div aria-hidden="true" className="bg-cold-grid absolute inset-0 opacity-35" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_.8fr]">
            <div><h2 className="inner-heading">Jelajahi layout pabrik kami secara 3D.</h2><p className="mt-3 text-sm leading-relaxed text-white/80">Putar, zoom, dan tinjau penempatan area produksi langsung dari browser.</p><a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#111d24] hover:bg-[#f8f7f4]">Luncurkan Visualisasi 3D <ArrowUpRight className="size-4 text-[#e31e24]" /></a></div>
            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/20 bg-white/8 p-4">
              {ZONES.map(({ icon: Icon, title }) => <div key={title} className="flex items-center gap-2 rounded-xl bg-white/10 p-3 text-xs"><Icon className="size-4 shrink-0 text-white" />{title}</div>)}
              <div className="flex items-center justify-center rounded-xl bg-white/10 p-2"><Box className="size-6" /></div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
