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
        <div className="inner-container grid items-center gap-4 md:grid-cols-[1.4fr_.6fr] lg:gap-8">
          <Reveal>
            <h1 className="inner-title">Fasilitas <span className="brand-gradient-text">produksi.</span></h1>
            <p className="mt-3 text-sm leading-relaxed sm:text-base text-[#1b3b4b]/85">Alur produksi satu arah, suhu terkontrol, dan ketertelusuran digital.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl brand-red px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#c1151b]"><Box className="size-4" /> Buka Tur Layout Pabrik 3D <ArrowUpRight className="size-4" /></a>
              <Link href="/kontak" className="inline-flex items-center rounded-xl border border-[#1b3b4b]/20 px-4 py-2.5 text-sm font-semibold hover:border-[#e31e24] hover:text-[#e31e24]">Jadwalkan Kunjungan Pabrik</Link>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="hidden md:block">
            <PageVisual id="facility-page-shape" image="/images/landing/poultry-production.webp" alt="Gambaran fasilitas pengolahan daging ayam" />
          </Reveal>
        </div>
      </section>

      <section className="inner-container pb-5 pt-2 sm:pb-7 sm:pt-3">
        <Reveal className="mb-4 sm:mb-5"><h2 className="inner-heading">Lima zona rantai dingin.</h2></Reveal>
        <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {ZONES.map(({ icon: Icon, title, temp, description }, index) => (
            <StaggerItem key={title} className="rounded-[22px] border border-[#1b3b4b]/10 brand-card p-4 shadow-sm">
              <div className="flex items-center justify-between"><span className="flex size-9 items-center justify-center rounded-xl brand-icon"><Icon className="size-5" /></span><span className="text-xs font-medium text-[#1b3b4b]/65">Zona 0{index + 1}</span></div>
              <p className="mt-3 font-display text-[26px] leading-tight sm:text-[30px] font-extrabold tracking-tight text-[#1b3b4b]">{temp}</p>
              <h3 className="mt-1 font-display font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1b3b4b]/80">{description}</p>
            </StaggerItem>
          ))}
          <StaggerItem className="rounded-[22px] brand-dark p-4 text-white xl:col-span-5 xl:flex xl:items-center xl:gap-6">
            <div className="flex shrink-0 items-center gap-2"><ShieldCheck className="size-6 text-white" /><h3 className="font-display text-base font-bold">Quality Assurance</h3></div>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-white/85 xl:mt-0 xl:flex-row xl:flex-wrap xl:gap-x-6">
              {["Verifikasi kadar air dan bobot netto", "QC sample rutin di cold storage", "Monitoring bobot fresh hingga ABF Out"].map((item) => <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0" />{item}</li>)}
            </ul>
          </StaggerItem>
        </StaggerGroup>
      </section>

      <section className="inner-container pt-2 pb-9 sm:pt-3 sm:pb-12">
        <Reveal className="relative overflow-hidden rounded-[26px] brand-dark p-5 text-white sm:p-7">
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
