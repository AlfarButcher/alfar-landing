"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  Cpu,
  Layers,
  MapPin,
  Scale,
  ShieldCheck,
  Snowflake,
  Store,
  ThermometerSnowflake,
} from "lucide-react";
import Link from "next/link";
import {
  Reveal,
  SPRING_GENTLE,
  SPRING_SNAPPY,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { CATALOG_PRODUCTS } from "@/data/products";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

const PROCESS_STEPS = [
  {
    no: "01",
    title: "Penerimaan & QC Fresh",
    metric: "Kadar Air & Bobot Netto",
    detail:
      "Bahan baku masuk ditimbang per keranjang dengan pemeriksaan kadar air dan suhu awal sebelum masuk lini olah.",
  },
  {
    no: "02",
    title: "Cutting & Divisi Gramasi",
    metric: "Toleransi ±5 gr",
    detail:
      "Pemotongan boneless, karkas, dan parting dikelompokkan presisi sesuai spesifikasi SPK & standar gramasi Alfar.",
  },
  {
    no: "03",
    title: "Air Blast Freezer (ABF)",
    metric: "Suhu Inti −35°C",
    detail:
      "Pembekuan cepat di unit ABF menjaga struktur serat daging, menekan penyusutan, dan mengunci kesegaran alami.",
  },
  {
    no: "04",
    title: "Packing Higienis & Label",
    metric: "Kartu Media Terverifikasi",
    detail:
      "Pengemasan vakum/retail pack dan curah B2B dengan kode batch serta jumlah pack terverifikasi per wadah.",
  },
  {
    no: "05",
    title: "Cold Storage & Distribusi",
    metric: "CS 1 & CS 2 · −18°C",
    detail:
      "Penyimpanan beku terpantau stok real-time dan siap kirim menggunakan armada berpendingin ke mitra.",
  },
];

export function HomeClient() {
  const featuredProducts = CATALOG_PRODUCTS.filter((p) => p.highlight).slice(
    0,
    6,
  );

  return (
    <div className="bg-[#f8f7f4]">
      {/* ==================== 1. CINEMATIC DEEP-NAVY HERO + FROSTED GLASS HUD ==================== */}
      <section className="relative min-h-[92vh] overflow-hidden bg-[#0d1f2a] text-white pt-28 pb-20 lg:pt-36 lg:pb-24">
        {/* Atmospheric backdrop layers */}
        <div className="bg-cold-grid pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#1b3b4b]/70 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#e31e24]/18 blur-[130px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SPRING_SNAPPY}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#e31e24] live-dot" />
                <span>Pabrik Pengolahan Protein Hewani</span>
                <span className="text-white/35">·</span>
                <span className="inline-flex items-center gap-1 text-white/75">
                  <MapPin className="h-3 w-3 text-[#e31e24]" />
                  {siteConfig.locationShort}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_GENTLE, delay: 0.06 }}
                className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[58px] lg:leading-[1.05]"
              >
                Potongan Daging Ayam{" "}
                <span className="font-editorial italic font-normal text-[#ff5a5f]">
                  Presisi Manufaktur
                </span>{" "}
                untuk Skala Bisnis Anda.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_GENTLE, delay: 0.12 }}
                className="max-w-xl text-base leading-relaxed text-white/72 sm:text-lg"
              >
                Alfar Butcher mengolah daging ayam segar dan beku — dari{" "}
                <strong className="font-semibold text-white">
                  Boneless Dada/Paha, Karkas, Middle Wing, hingga Giling &amp;
                  Marinasi
                </strong>{" "}
                — dengan kendali rantai dingin penuh dan ketertelusuran batch
                berbasis ERP.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_GENTLE, delay: 0.18 }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <Link
                  href="/produk"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#e31e24] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#e31e24]/30 transition hover:bg-[#c1151b]"
                >
                  <span>Jelajahi Katalog Produk</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <a
                  href={siteConfig.plant3dUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/[0.12]"
                >
                  <Box className="h-4 w-4 text-[#ff6b70]" />
                  <span>Tur Pabrik 3D</span>
                  <ArrowUpRight className="h-4 w-4 text-white/65 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>

              {/* Micro-Metrics Strip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_GENTLE, delay: 0.24 }}
                className="grid grid-cols-3 gap-4 border-t border-white/10 pt-7 max-w-lg"
              >
                <div>
                  <p className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {siteConfig.stats.activeSkus}
                  </p>
                  <p className="mt-0.5 text-xs text-white/60">
                    SKU Ayam &amp; Protein
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {siteConfig.stats.gramasiTolerance}
                  </p>
                  <p className="mt-0.5 text-xs text-white/60">
                    Toleransi Gramasi
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {siteConfig.stats.abfTemp}
                  </p>
                  <p className="mt-0.5 text-xs text-white/60">
                    Pembekuan Cepat ABF
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Frosted-Glass Cold-Chain Telemetry HUD (inspired by Ref 2 & Ref 4) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ ...SPRING_GENTLE, delay: 0.16 }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md space-y-3.5">
                {/* Top HUD Card: Gramasi Precision Ring */}
                <div className="glass-dark rounded-3xl p-5">
                  <div className="flex items-center justify-between text-xs text-white/65">
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.12em]">
                      <Scale className="h-3.5 w-3.5 text-[#ff5a5f]" />
                      Gramasi Control
                    </span>
                    <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      QC Verified
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-5">
                    {/* Radial Precision Gauge */}
                    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                      <svg
                        viewBox="0 0 100 100"
                        className="h-full w-full -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="7"
                          strokeDasharray="4 4"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="#e31e24"
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray="244 264"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-display text-xl font-extrabold tabular-nums">
                          99.4%
                        </span>
                        <span className="text-[10px] text-white/55">
                          On-Spec
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      <p className="font-display text-sm font-bold text-white">
                        Standar Gramasi Alfar
                      </p>
                      <p className="leading-relaxed text-white/68">
                        Setiap pack BSB/BSL 250 gr, 450–550 gr, dan 1.000 gr
                        melalui verifikasi bobot &amp; kartu media sebelum masuk
                        ABF.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Middle HUD Card: Cold Chain Telemetry */}
                <div className="glass-dark rounded-3xl p-5">
                  <div className="flex items-center justify-between text-xs text-white/65">
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.12em]">
                      <ThermometerSnowflake className="h-3.5 w-3.5 text-sky-300" />
                      Cold-Chain Telemetry
                    </span>
                    <span className="font-mono text-[11px] text-white/50">
                      ABF · CS1 · CS2
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/[0.06] p-3 border border-white/10">
                      <p className="text-[11px] text-white/55">
                        Air Blast Freezer
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-white">
                        −35°C
                      </p>
                      <p className="mt-0.5 text-[11px] text-sky-300">
                        Quick Freeze Active
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/[0.06] p-3 border border-white/10">
                      <p className="text-[11px] text-white/55">
                        Cold Storage Hold
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-white">
                        −18°C
                      </p>
                      <p className="mt-0.5 text-[11px] text-emerald-300">
                        Stok Terpantau ERP
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Floating Product Pill (inspired by Ref 4 bottom white floating card) */}
                <div className="glass-light-float flex items-center justify-between gap-3 rounded-3xl p-3.5 text-[#111d24]">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/products/dada-boneless.jpg"
                      alt="Boneless Dada Ayam Alfar Butcher"
                      className="h-14 w-14 rounded-2xl object-cover border border-[#1b3b4b]/10"
                    />
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#e31e24]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#e31e24]">
                        Best Seller B2B
                      </span>
                      <p className="mt-0.5 font-display text-sm font-bold leading-tight">
                        Boneless Dada (BSB)
                      </p>
                      <p className="text-xs text-[#1b3b4b]/70">
                        250g · 500g · 1kg · Fresh/Frozen
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/produk"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1b3b4b] text-white transition hover:bg-[#e31e24]"
                    aria-label="Lihat Katalog Produk"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== 2. BENTO SHOWCASE (Ref 1 + Ref 2 Pattern) ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]">
              Mengapa Mitra Memilih Alfar Butcher
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111d24] sm:text-4xl">
              Bukan sekadar pemasok — kami membangun{" "}
              <span className="font-editorial italic font-normal text-[#1b3b4b]">
                lini manufaktur presisi.
              </span>
            </h2>
          </div>
          <Link
            href="/tentang-kami"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b3b4b] hover:text-[#e31e24] transition"
          >
            <span>Tentang Pabrik Soreang</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <StaggerGroup className="grid gap-5 md:grid-cols-12">
          {/* Card 1: Brand Monogram Tile (inspired by Ref 2 bottom-left logo tile) */}
          <StaggerItem className="md:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#1b3b4b] p-7 text-white shadow-sm">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-white/80">
                  Identitas Mutu
                </span>
                <ShieldCheck className="h-5 w-5 text-[#ff5a5f]" />
              </div>
              <div className="my-8 flex flex-col items-center text-center">
                <img
                  src="/images/logos/logo-square-duotone.png"
                  alt="Monogram Alfar Butcher"
                  className="h-28 w-auto drop-shadow-xl"
                />
              </div>
              <p className="text-xs leading-relaxed text-white/70">
                Beroperasi dari <strong className="text-white">Soreang, Kabupaten Bandung</strong>{" "}
                untuk menyuplai kebutuhan protein hewani modern trade, restoran,
                katering, dan ritel harian.
              </p>
            </div>
          </StaggerItem>

          {/* Card 2: Comparison Floating Card (inspired by Ref 1 Instance Switch card) */}
          <StaggerItem className="md:col-span-8">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#1b3b4b]/10 bg-white p-7 sm:p-8 shadow-sm">
              <div className="bg-paper-grid pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-lg">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e31e24]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e31e24]">
                    Efisiensi Dapur B2B
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-[#111d24]">
                    Custom Cut &amp; Gramasi Terstandar
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1b3b4b]/75">
                    Tim dapur tidak perlu lagi memotong ulang atau menanggung
                    susut tak terukur. Setiap pesanan diproses sesuai SPK dan
                    bobot target per pack.
                  </p>
                </div>
              </div>

              <div className="relative mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#1b3b4b]/10 bg-[#f8f7f4] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1b3b4b]/55">
                    Pasokan Konvensional
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold text-[#111d24]">
                    Bobot &amp; Potongan Acak
                  </p>
                  <p className="mt-1 text-xs text-[#1b3b4b]/65">
                    Waktu prep lama, yield dapur tidak konsisten, kadar air
                    tidak terpantau.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#e31e24]/25 bg-[#fff7f7] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#e31e24]">
                      Standar Alfar Butcher
                    </p>
                    <span className="rounded-full bg-[#e31e24] px-2 py-0.5 text-[10px] font-bold text-white">
                      Presisi
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-xl font-extrabold text-[#111d24]">
                    Toleransi ±5 gr · Siap Olah
                  </p>
                  <p className="mt-1 text-xs text-[#1b3b4b]/75">
                    Tercatat di sistem ERP per SPK, lolos QC kadar air &amp;
                    rantai dingin ABF.
                  </p>
                </div>
              </div>
            </div>
          </StaggerItem>

          {/* Card 3: Interactive 3D Plant Tour Showcase */}
          <StaggerItem className="md:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#0d1f2a] p-7 sm:p-8 text-white">
              <div className="bg-cold-grid pointer-events-none absolute inset-0 opacity-50" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#e31e24]/25 blur-3xl"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-white/85">
                  <Layers className="h-3.5 w-3.5 text-[#ff5a5f]" />
                  Interactive 3D Plant Tour
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
                  Lihat Tata Ruang Pabrik Alfar Secara 3D
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/70">
                  Telusuri langsung alur ruangan manufaktur kami — mulai dari
                  zona penerimaan, ruang potong &amp; gramasi, unit Air Blast
                  Freezer (ABF), ruang packing, hingga Cold Storage.
                </p>
              </div>
              <div className="relative mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.plant3dUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#e31e24] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c1151b]"
                >
                  <span>Buka Layout Pabrik 3D</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <Link
                  href="/fasilitas-produksi"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-white/10"
                >
                  <span>Detail Fasilitas</span>
                </Link>
              </div>
            </div>
          </StaggerItem>

          {/* Card 4: Traceable ERP + Alfar Foodmart Ecosystem */}
          <StaggerItem className="md:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#1b3b4b]/10 bg-white p-7 shadow-sm">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1b3b4b]/8 text-[#1b3b4b]">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold text-[#111d24]">
                  Terkendali ERP &amp; Terhubung Ritel
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1b3b4b]/75">
                  Setiap perpindahan bahan baku, penyusutan bobot, dan stok Cold
                  Storage dicatat real-time melalui sistem ERP internal kami.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-[#1b3b4b]/10 bg-[#f8f7f4] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Store className="h-4 w-4 text-[#e31e24]" />
                    <span className="font-display text-sm font-bold text-[#111d24]">
                      Belanja Eceran?
                    </span>
                  </div>
                  <a
                    href={siteConfig.foodmart.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#e31e24] hover:underline"
                  >
                    <span>Alfar Foodmart</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="mt-1.5 text-xs text-[#1b3b4b]/70">
                  {siteConfig.foodmart.description}
                </p>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* ==================== 3. SHOWCASE PRODUK UNGGULAN (REAL PHOTOS) ==================== */}
      <section className="border-y border-[#1b3b4b]/10 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]">
                Katalog Pilihan
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111d24] sm:text-4xl">
                Potongan Ayam Segar &amp; Beku Siap Kirim
              </h2>
            </div>
            <Link
              href="/produk"
              className="group inline-flex items-center gap-2 rounded-full border border-[#1b3b4b]/15 bg-[#f8f7f4] px-5 py-2.5 text-sm font-semibold text-[#111d24] transition hover:border-[#e31e24] hover:text-[#e31e24]"
            >
              <span>Lihat Semua 60+ SKU</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={SPRING_SNAPPY}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#1b3b4b]/10 bg-[#f8f7f4] transition-colors hover:border-[#e31e24]/35 hover:bg-white hover:shadow-xl hover:shadow-[#1b3b4b]/[0.06]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-white p-6 flex items-center justify-center">
                    {product.image && (
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-[#1b3b4b]/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#1b3b4b]/55">
                        {product.storage}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-extrabold text-[#111d24]">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#1b3b4b]/75">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#1b3b4b]/10 pt-3.5">
                      <span className="text-xs font-semibold tabular-nums text-[#111d24]">
                        {product.gramasi}
                      </span>
                      <a
                        href={buildWhatsappUrl(
                          `Halo Alfar Butcher, saya tertarik dengan produk ${product.name} (${product.gramasi}). Mohon info harga B2B.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#e31e24] hover:underline"
                      >
                        <span>Tanya Harga</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ==================== 4. ALUR 5 TAHAP PRODUKSI ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]">
            Alur Manufaktur Terkendali
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111d24] sm:text-4xl">
            Dari Penerimaan Fresh Hingga Cold Storage
          </h2>
        </Reveal>

        <StaggerGroup className="grid gap-4 md:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <StaggerItem key={step.no}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#1b3b4b]/10 bg-white p-5 shadow-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold text-[#e31e24]">
                      TAHAP {step.no}
                    </span>
                    <Snowflake className="h-4 w-4 text-[#1b3b4b]/35" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-extrabold text-[#111d24]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#1b3b4b]/75">
                    {step.detail}
                  </p>
                </div>
                <div className="mt-4 border-t border-[#1b3b4b]/10 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1b3b4b]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#e31e24]" />
                    {step.metric}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ==================== 5. CTA PENUTUP B2B ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-[#1b3b4b] px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="bg-cold-grid pointer-events-none absolute inset-0 opacity-45" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#e31e24]/30 blur-3xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7075]">
                  Siap Bermitra · Soreang &amp; Bandung Raya
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Butuh Pasokan Daging Ayam Rutin dengan Gramasi Konsisten?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  Diskusikan kebutuhan potongan, jadwal pengiriman, dan uji
                  sampel langsung bersama tim B2B Alfar Butcher.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/kontak"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e31e24] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#e31e24]/30 transition hover:bg-[#c1151b]"
                >
                  <span>Ajukan Penawaran B2B</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsappUrl(
                    "Halo Alfar Butcher, saya ingin konsultasi pasokan daging ayam untuk bisnis kami.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/18"
                >
                  <span>Chat WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
