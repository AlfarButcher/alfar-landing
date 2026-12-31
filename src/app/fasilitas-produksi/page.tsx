import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  Layers,
  Scale,
  ShieldCheck,
  Snowflake,
  ThermometerSnowflake,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Fasilitas & Standar Produksi",
  description:
    "Fasilitas pabrik pengolahan daging ayam Alfar Butcher di Soreang, Bandung: Receiving QC, Divisi Gramasi, Air Blast Freezer (ABF), Packing, Cold Storage, dan Tur Pabrik 3D.",
};

const PLANT_ZONES = [
  {
    code: "ZONA 01",
    title: "Penerimaan & QC Fresh",
    temp: "0°C – 4°C",
    desc: "Penimbangan bahan baku per keranjang, uji kadar air, verifikasi kesegaran fisik, dan pencatatan Tally Supplier secara real-time.",
  },
  {
    code: "ZONA 02",
    title: "Cutting & Divisi Gramasi",
    temp: "10°C – 12°C",
    desc: "Pemotongan boneless, parting, dan penimbangan gramasi presisi (±5 gr) dengan verifikasi kartu media di setiap wadah.",
  },
  {
    code: "ZONA 03",
    title: "Air Blast Freezer (ABF 1–3)",
    temp: "−35°C",
    desc: "Pembekuan cepat berkecepatan udara tinggi untuk menjaga integritas sel daging, warna alami, dan meminimalkan drip loss.",
  },
  {
    code: "ZONA 04",
    title: "Ruang Packing Higienis",
    temp: "10°C – 12°C",
    desc: "Pengemasan retail pack maupun curah B2B dengan pelabelan batch, tanggal produksi, serta verifikasi isi per media.",
  },
  {
    code: "ZONA 05",
    title: "Cold Storage (CS 1 & CS 2)",
    temp: "−18°C",
    desc: "Penyimpanan beku terpisah untuk bahan baku dan produk jadi dengan pelacakan stok per kartu media dan QC Sample berkala.",
  },
];

export default function FasilitasProduksiPage() {
  return (
    <div className="bg-[#f8f7f4]">
      {/* Dark Atmospheric Hero + Signature 3D Plant Tour */}
      <section className="relative overflow-hidden bg-[#0d1f2a] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="bg-cold-grid pointer-events-none absolute inset-0 opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#e31e24]/20 blur-[120px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-white/85">
                <ThermometerSnowflake className="h-3.5 w-3.5 text-sky-300" />
                Fasilitas Rantai Dingin · {siteConfig.locationShort}
              </span>
              <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl leading-[1.06]">
                Standar Pabrik Modern dengan{" "}
                <span className="font-editorial italic font-normal text-[#ff5a5f]">
                  Kontrol Suhu &amp; Tata Ruang 3D.
                </span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-white/75">
                Seluruh zona pengolahan dirancang searah (*one-way hygienic
                flow*) untuk mencegah kontaminasi silang, menjaga kestabilan
                suhu, dan memudahkan audit mutu bagi mitra B2B.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={siteConfig.plant3dUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#e31e24] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#e31e24]/30 transition hover:bg-[#c1151b]"
                >
                  <Box className="h-4 w-4" />
                  <span>Buka Tur Layout Pabrik 3D</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <Link
                  href="/kontak"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <span>Jadwalkan Kunjungan Pabrik</span>
                </Link>
              </div>
            </Reveal>

            {/* Interactive 3D Plant Tour Glass Card */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="glass-dark rounded-3xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/75">
                    <Layers className="h-4 w-4 text-[#ff5a5f]" />
                    Interactive 3D Layout
                  </span>
                  <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    Live Web 3D
                  </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#08141c]/80 p-5">
                  <p className="font-mono text-[11px] text-sky-300">
                    alfar-layout3-d.vercel.app
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    Eksplorasi Denah Produksi Alfar Butcher
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    Putar, zoom, dan tinjau penempatan ruang terima bahan baku,
                    area gramasi, mesin ABF, ruang packing, dan Cold Storage
                    langsung dari browser Anda.
                  </p>
                </div>

                <a
                  href={siteConfig.plant3dUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#0d1f2a] transition hover:bg-[#f8f7f4]"
                >
                  <span>Luncurkan Visualisasi 3D</span>
                  <ArrowUpRight className="h-4 w-4 text-[#e31e24]" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5 Plant Zones */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <Reveal className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]">
            Zona Pengolahan
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#111d24]">
            5 Zona Rantai Dingin Terintegrasi
          </h2>
        </Reveal>

        <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PLANT_ZONES.map((zone) => (
            <StaggerItem key={zone.code}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#1b3b4b]/10 bg-white p-6 shadow-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#e31e24]">
                      {zone.code}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1b3b4b]/8 px-2.5 py-1 text-xs font-bold tabular-nums text-[#1b3b4b]">
                      <Snowflake className="h-3 w-3" />
                      {zone.temp}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-[#111d24]">
                    {zone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1b3b4b]/75">
                    {zone.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}

          {/* QC & Traceability Summary Card */}
          <StaggerItem>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#1b3b4b] p-6 text-white">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#ff7075]">
                    QUALITY ASSURANCE
                  </span>
                  <ShieldCheck className="h-5 w-5 text-[#ff5a5f]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold">
                  Audit Mutu &amp; Monitoring Penyusutan
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-white/80">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#ff5a5f]" />
                    Verifikasi kadar air &amp; bobot netto setiap kedatangan
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#ff5a5f]" />
                    Pengambilan QC Sample rutin di Cold Storage
                  </li>
                  <li className="flex items-center gap-2">
                    <Scale className="h-3.5 w-3.5 text-[#ff5a5f]" />
                    Pelacakan bobot live dari Fresh hingga ABF Out
                  </li>
                </ul>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>
    </div>
  );
}
