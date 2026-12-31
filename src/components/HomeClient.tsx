"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Box, Store } from "lucide-react";
import Link from "next/link";
import {
  Reveal,
  SPRING_GENTLE,
  SPRING_SNAPPY,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

const HERO_SHOWCASE = [
  {
    title: "Boneless Dada",
    tag: "BSB · ±5 gr",
    stat: "250g · 500g · 1kg",
    image: "/images/products/dada-boneless.jpg",
    bg: "from-[#f3f5f7] to-[#e6ecf0]",
  },
  {
    title: "Boneless Paha",
    tag: "BSL · Fresh & Frozen",
    stat: "ABF −35°C",
    image: "/images/products/paha-boneless.jpg",
    bg: "from-[#fff3f3] to-[#f8e4e5]",
  },
  {
    title: "Middle Wing",
    tag: "Parting Pilihan",
    stat: "CS −18°C",
    image: "/images/products/middle-wing.jpg",
    bg: "from-[#eef3f6] to-[#dde6ec]",
  },
];

export function HomeClient() {
  return (
    <div className="bg-white text-[#111d24]">
      {/* ==================== 1. SIMPLE, BREATHING HERO (Ref 1 + Ref 2) ==================== */}
      <section className="relative overflow-hidden bg-white pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Centered Minimal Copy */}
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING_SNAPPY}
              className="inline-flex items-center gap-2 rounded-full border border-[#1b3b4b]/12 bg-[#f8f7f4] px-3.5 py-1 text-xs font-semibold text-[#1b3b4b]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#e31e24]" />
              Alfar Butcher · Soreang, Bandung
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_GENTLE, delay: 0.05 }}
              className="mt-6 font-display text-5xl font-extrabold tracking-tight text-[#111d24] sm:text-6xl lg:text-[72px] lg:leading-[1.02]"
            >
              Potongan Presisi.
              <br />
              <span className="font-editorial italic font-normal text-[#e31e24]">
                Rantai Dingin
              </span>{" "}
              Terjaga.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_GENTLE, delay: 0.11 }}
              className="mx-auto mt-5 max-w-xl text-base text-[#1b3b4b]/70 sm:text-lg"
            >
              Pabrik pengolahan daging ayam segar &amp; beku untuk kebutuhan
              HoReCa, modern trade, dan ritel harian.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_GENTLE, delay: 0.16 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href="/produk"
                className="group inline-flex items-center gap-2 rounded-full bg-[#111d24] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e31e24]"
              >
                <span>Lihat Produk</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={siteConfig.plant3dUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1b3b4b]/15 bg-[#f8f7f4] px-6 py-3 text-sm font-semibold text-[#111d24] transition hover:border-[#111d24]"
              >
                <Box className="h-4 w-4 text-[#e31e24]" />
                <span>Tur Pabrik 3D</span>
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </a>
            </motion.div>
          </div>

          {/* 3 Large Visual Showcase Cards right under hero (Ref 1 Corebit style) */}
          <StaggerGroup
            stagger={0.08}
            delayChildren={0.18}
            className="mt-14 grid gap-4 md:grid-cols-3"
          >
            {HERO_SHOWCASE.map((item) => (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={SPRING_SNAPPY}
                  className={`group relative flex h-[300px] sm:h-[340px] flex-col justify-between overflow-hidden rounded-[32px] bg-gradient-to-br ${item.bg} p-6`}
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold text-[#111d24] backdrop-blur-md">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#1b3b4b]/70">
                      {item.stat}
                    </span>
                  </div>

                  <div className="relative my-auto flex items-center justify-center py-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-44 sm:h-48 w-auto object-contain drop-shadow-[0_18px_28px_rgba(17,29,36,0.16)] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="relative z-10 flex items-center justify-between">
                    <p className="font-display text-lg font-extrabold text-[#111d24]">
                      {item.title}
                    </p>
                    <Link
                      href="/produk"
                      aria-label={`Lihat ${item.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111d24] shadow-sm transition group-hover:bg-[#e31e24] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ==================== 2. GIANT PRODUCT & BRAND BENTO GRID (Ref 1 + Ref 2 + Ref 4) ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <Reveal className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]">
              Katalog Utama
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#111d24] sm:text-5xl">
              Produk Pilihan.
            </h2>
          </div>
          <Link
            href="/produk"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b3b4b] hover:text-[#e31e24] transition"
          >
            <span>Semua 60+ SKU</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <StaggerGroup className="grid gap-5 md:grid-cols-12">
          {/* BENTO 1 (7 cols, HUGE): Boneless BSB & BSL */}
          <StaggerItem className="md:col-span-7">
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_SNAPPY}
              className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[36px] bg-[#f8f7f4] p-8 sm:p-10 border border-[#1b3b4b]/8"
            >
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#e31e24]">
                    Boneless Series
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111d24] sm:text-4xl">
                    Dada &amp; Paha Tanpa Tulang
                  </h3>
                  <p className="mt-2 text-sm text-[#1b3b4b]/70">
                    BSB &amp; BSL · 250 gr, 500 gr, 1 kg · Toleransi ±5 gr
                  </p>
                </div>
                <Link
                  href="/produk"
                  aria-label="Lihat Boneless Series"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111d24] text-white transition group-hover:bg-[#e31e24]"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>

              <div className="relative mt-6 grid grid-cols-2 items-center gap-4">
                <img
                  src="/images/products/dada-boneless.jpg"
                  alt="Boneless Dada Ayam"
                  className="mx-auto h-48 sm:h-56 w-auto object-contain rounded-2xl transition-transform duration-500 group-hover:scale-105"
                />
                <img
                  src="/images/products/paha-boneless.jpg"
                  alt="Boneless Paha Ayam"
                  className="mx-auto h-48 sm:h-56 w-auto object-contain rounded-2xl transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.div>
          </StaggerItem>

          {/* BENTO 2 (5 cols, Ref 2 Deep Navy Brand Monogram Tile) */}
          <StaggerItem className="md:col-span-5">
            <div className="relative flex min-h-[420px] flex-col items-center justify-between overflow-hidden rounded-[36px] bg-[#1b3b4b] p-8 sm:p-10 text-white">
              <div className="bg-cold-grid pointer-events-none absolute inset-0 opacity-45" />
              <div className="relative z-10 flex w-full items-center justify-between text-xs text-white/65">
                <span className="font-semibold uppercase tracking-[0.14em]">
                  Alfar Butcher
                </span>
                <span className="font-mono">EST · BANDUNG</span>
              </div>

              <div className="relative z-10 my-6 flex flex-col items-center">
                <img
                  src="/images/logos/logo-square-duotone.png"
                  alt="Alfar Butcher Brand Mark"
                  className="h-40 w-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)]"
                />
              </div>

              <div className="relative z-10 flex w-full items-center justify-between border-t border-white/15 pt-4 text-xs text-white/75">
                <span>Halal · Cold Chain</span>
                <span className="font-bold text-white">±5 gr Presisi</span>
              </div>
            </div>
          </StaggerItem>

          {/* BENTO 3 (5 cols, Karkas & Potong) */}
          <StaggerItem className="md:col-span-5">
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_SNAPPY}
              className="group relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[36px] bg-[#f8f7f4] p-8 border border-[#1b3b4b]/8"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1b3b4b]/60">
                    Karkas &amp; Potong
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-extrabold text-[#111d24] sm:text-3xl">
                    Ayam Utuh &amp; Potong 8/10
                  </h3>
                </div>
                <Link
                  href="/produk"
                  aria-label="Lihat Karkas & Ayam Potong"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#111d24] border border-[#1b3b4b]/10 transition group-hover:bg-[#e31e24] group-hover:text-white group-hover:border-[#e31e24]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="my-4 flex items-center justify-center">
                <img
                  src="/images/products/ayam-potong.jpg"
                  alt="Ayam Potong Alfar Butcher"
                  className="h-52 w-auto object-contain rounded-2xl transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <p className="text-xs font-semibold tabular-nums text-[#1b3b4b]/70">
                Karkas 08-09 · 09-10 · Potong 8 &amp; 10
              </p>
            </motion.div>
          </StaggerItem>

          {/* BENTO 4 (7 cols, Dark Atmospheric Glass Card — Ref 2 + Ref 4) */}
          <StaggerItem className="md:col-span-7">
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_SNAPPY}
              className="group relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[36px] bg-[#0d1f2a] p-8 sm:p-10 text-white"
            >
              <div className="bg-cold-grid pointer-events-none absolute inset-0 opacity-50" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#e31e24]/25 blur-3xl"
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff6b70]">
                    Giling · Marinasi · Parting
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Saikoro, Teriyaki &amp; Daging Giling
                  </h3>
                </div>
                <Link
                  href="/produk"
                  aria-label="Lihat Olahan & Giling"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition group-hover:bg-[#e31e24]"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>

              <div className="relative z-10 mt-6 grid items-center gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white p-3 flex items-center justify-center">
                    <img
                      src="/images/products/chicken-saikoro.jpg"
                      alt="Chicken Saikoro"
                      className="h-32 w-auto object-contain"
                    />
                  </div>
                  <div className="rounded-2xl bg-white p-3 flex items-center justify-center">
                    <img
                      src="/images/products/daging-giling.png"
                      alt="Daging Ayam Giling"
                      className="h-32 w-auto object-contain"
                    />
                  </div>
                </div>

                {/* Minimal Frosted Glass Telemetry Card (Ref 4 style) */}
                <div className="sm:col-span-5 glass-dark rounded-3xl p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                    Cold Chain
                  </p>
                  <p className="mt-2 font-display text-3xl font-extrabold tabular-nums">
                    −35°C
                  </p>
                  <p className="mt-1 text-xs text-sky-300">
                    ABF Quick Freeze · CS −18°C
                  </p>
                </div>
              </div>
            </motion.div>
          </StaggerItem>

          {/* BENTO 5 (6 cols, Crimson Accent — Tur Pabrik 3D) */}
          <StaggerItem className="md:col-span-6">
            <a
              href={siteConfig.plant3dUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-[36px] bg-[#e31e24] p-8 sm:p-10 text-white transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-xs font-semibold">
                  <Box className="h-3.5 w-3.5" />
                  Interactive 3D
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#e31e24] transition-transform group-hover:scale-105">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-10">
                <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Tur Layout Pabrik 3D
                </h3>
                <p className="mt-2 text-sm text-white/85">
                  Tinjau ruang potong, gramasi, ABF, dan Cold Storage secara
                  interaktif.
                </p>
              </div>
            </a>
          </StaggerItem>

          {/* BENTO 6 (6 cols, Clean Paper — Alfar Foodmart + B2B) */}
          <StaggerItem className="md:col-span-6">
            <div className="flex min-h-[280px] flex-col justify-between rounded-[36px] border border-[#1b3b4b]/10 bg-[#f8f7f4] p-8 sm:p-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1b3b4b] border border-[#1b3b4b]/10">
                  <Store className="h-3.5 w-3.5 text-[#e31e24]" />
                  B2B &amp; Retail
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#111d24]">
                  Siap Kirim Harian.
                </h3>
                <p className="mt-2 text-sm text-[#1b3b4b]/75">
                  Pasokan partai besar lewat Alfar Butcher, atau belanja eceran
                  harian di Alfar Foodmart.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsappUrl(
                      "Halo Alfar Butcher, saya ingin konsultasi pasokan B2B.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111d24] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e31e24]"
                  >
                    <span>Sales B2B</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={siteConfig.foodmart.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#1b3b4b]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#111d24] transition hover:border-[#e31e24] hover:text-[#e31e24]"
                  >
                    <span>Alfar Foodmart</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>
    </div>
  );
}
