"use client";

import {
  ArrowRight, ArrowUpRight, Box, Check, ClipboardCheck, Factory, PackageCheck,
  Scale, Snowflake, Store,
} from "lucide-react";
import Link from "next/link";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

const ADVANTAGES = [
  { icon: Scale, title: "Potongan Presisi", description: "Gramasi konsisten" },
  { icon: Snowflake, title: "Rantai Dingin", description: "Suhu selalu terkontrol" },
  { icon: ClipboardCheck, title: "Kontrol Kualitas", description: "Di setiap tahap produksi" },
  { icon: PackageCheck, title: "Pasokan Terencana", description: "Untuk kebutuhan bisnis" },
];

const PRODUCTS = [
  { title: "Boneless Dada", image: "/images/products/dada-boneless.jpg" },
  { title: "Boneless Paha", image: "/images/products/paha-boneless.jpg" },
  { title: "Ayam Utuh & Potong", image: "/images/products/ayam-potong.jpg" },
  { title: "Middle Wing", image: "/images/products/middle-wing.jpg" },
  { title: "Chicken Saikoro", image: "/images/products/chicken-saikoro.jpg" },
  { title: "Daging Ayam Giling", image: "/images/products/daging-giling.png" },
];

const STATS = [
  { icon: Factory, value: siteConfig.stats.dailyCapacity, label: "Kapasitas olah harian" },
  { icon: Box, value: siteConfig.stats.activeSkus, label: "Varian produk" },
  { icon: Scale, value: siteConfig.stats.gramasiTolerance, label: "Toleransi gramasi" },
  { icon: Snowflake, value: siteConfig.stats.coldStorageTemp, label: "Suhu cold storage" },
];

const PROCESS = [
  { title: "Penerimaan & QC", label: "0–4°C", icon: ClipboardCheck },
  { title: "Cutting & Gramasi", label: "±5 gr", icon: Scale },
  { title: "Air Blast Freezer", label: siteConfig.stats.abfTemp, icon: Snowflake },
  { title: "Packing & Cold Storage", label: siteConfig.stats.coldStorageTemp, icon: PackageCheck },
];

const container = "mx-auto max-w-7xl px-5 sm:px-8 lg:px-10";
const heading = "font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-[36px] leading-[1.15]";
const eyebrow = "inline-flex w-fit items-center gap-2 rounded-full bg-[#e31e24]/8 px-3 py-1.5 text-xs font-semibold text-[#1b3b4b] before:size-1.5 before:rounded-full before:bg-[#e31e24]";
const primaryButton = "group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#e31e24] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c1151b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e31e24]";
const secondaryButton = "group inline-flex items-center justify-center gap-2 rounded-2xl border border-[#1b3b4b]/25 px-5 py-3 text-sm font-semibold text-[#111d24] transition hover:border-[#e31e24] hover:text-[#e31e24]";

export function HomeClient() {
  return (
    <div className="overflow-hidden bg-white text-[#111d24]">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="landing-hero-shape" clipPathUnits="objectBoundingBox">
            <path d="M .69 0 H 1 V 1 H .044 Q 0 1 .015 .94 L .29 .38 Q .34 .27 .47 .21 Q .59 .15 .62 .07 Q .66 0 .69 0 Z" />
          </clipPath>
          <clipPath id="landing-about-shape" clipPathUnits="objectBoundingBox">
            <path d="M .24 0 H .95 Q 1 0 1 .1 V .64 Q 1 .71 .94 .77 L .81 .94 Q .77 1 .70 1 H .05 Q 0 1 0 .90 V .36 Q 0 .30 .05 .24 L .16 .06 Q .20 0 .24 0 Z" />
          </clipPath>
        </defs>
      </svg>

      <section className="relative mx-auto max-w-[1600px] bg-[#f8f7f4]/55 lg:min-h-[510px]">
        <div className={`${container} relative z-10 pt-28 pb-8 sm:pt-32 lg:pt-32 lg:pb-14`}>
          <Reveal className="max-w-xl lg:w-[47%]">
            <p className={eyebrow}>Manufaktur daging ayam · Bandung</p>
            <h1 className="mt-4 font-display text-[40px] font-extrabold leading-[1.11] tracking-[-0.05em] sm:text-[52px] lg:text-[54px] xl:text-[60px]">
              Potongan Presisi.<br />
              Rantai Dingin<br />Terjaga<span className="text-[#e31e24]">.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#1b3b4b]/85 sm:text-lg">
              Mitra pasokan daging ayam segar dan beku untuk HoReCa, modern trade, katering, dan ritel.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/produk" className={primaryButton}>
                Lihat Produk <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                <Box className="size-4 text-[#e31e24]" /> Tur Pabrik 3D
              </a>
            </div>
          </Reveal>
        </div>
        <div className="landing-hero-visual relative mx-5 h-[285px] sm:mx-8 sm:h-[390px] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full lg:w-[56%]">
          <div aria-hidden="true" className="landing-hero-ribbon absolute inset-0 bg-[#1b3b4b]/12" />
          <div className="landing-hero-photo absolute inset-0 overflow-hidden bg-[#1b3b4b]">
            <img src="/images/landing/poultry-production.webp" alt="Ilustrasi proses pengolahan daging ayam" fetchPriority="high" className="h-full w-full object-cover object-[66%_center]" />
            <div aria-hidden="true" className="landing-hero-corner absolute inset-0 bg-white/25" />
            <span className="absolute right-4 bottom-3 rounded-md bg-[#0d1f2a]/65 px-2 py-1 text-[10px] text-white">Ilustrasi produksi</span>
          </div>
        </div>
      </section>

      <section aria-label="Keunggulan Alfar Butcher">
        <StaggerGroup className={`${container} grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4 lg:py-10`}>
          {ADVANTAGES.map(({ icon: Icon, title, description }, index) => (
            <StaggerItem key={title} className={`flex flex-col items-center gap-2.5 px-3 text-center ${index % 2 === 1 ? "border-l border-[#1b3b4b]/15" : ""} ${index === 2 ? "lg:border-l lg:border-[#1b3b4b]/15" : ""}`}>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-[#e31e24]/8 text-[#e31e24]"><Icon className="size-6" strokeWidth={2} /></span>
              <div>
                <h2 className="text-sm font-bold">{title}</h2>
                <p className="mt-0.5 text-xs text-[#1b3b4b]/80 sm:text-sm">{description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className={`${container} py-8 sm:py-12`}>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-20">
          <Reveal className="relative h-[260px] rounded-[28px] bg-[#1b3b4b]/12 sm:h-[340px]">
            <div className="landing-about-photo absolute inset-0 overflow-hidden bg-[#1b3b4b]">
              <img src="/images/landing/boneless-preparation.webp" alt="Ilustrasi potongan dada dan paha ayam segar" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <p className={eyebrow}>Tentang Kami</p>
            <h2 className={`mt-3 ${heading}`}>Kualitas konsisten untuk bisnis yang terus tumbuh.</h2>
            <p className="mt-3 leading-relaxed text-[#1b3b4b]/85">Alfar Butcher menghadirkan produk ayam berkualitas dengan standar produksi dan rantai dingin terkontrol di Soreang, Bandung.</p>
            <ul className="mt-4 space-y-2 text-sm font-medium text-[#1b3b4b]">
              {["Potongan sesuai kebutuhan bisnis", "Pengolahan dan penyimpanan terintegrasi", "Pasokan segar dan beku"].map((benefit) => (
                <li key={benefit} className="flex items-center gap-2"><Check className="size-4 shrink-0 rounded-full bg-[#e31e24] p-0.5 text-white" />{benefit}</li>
              ))}
            </ul>
            <Link href="/tentang-kami" className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#e31e24] hover:text-[#c1151b]">
              Tentang Alfar <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-label="Kapasitas dan standar produksi" className={`${container} py-3 sm:py-5`}>
        <StaggerGroup className="grid grid-cols-2 gap-y-6 rounded-[24px] bg-[#1b3b4b]/7 px-3 py-6 sm:px-5 sm:py-7 lg:grid-cols-4">
          {STATS.map(({ icon: Icon, value, label }, index) => (
            <StaggerItem key={label} className={`flex items-center justify-center gap-3 px-2 sm:gap-4 ${index % 2 === 1 ? "border-l border-[#1b3b4b]/18" : ""} ${index === 2 ? "lg:border-l lg:border-[#1b3b4b]/18" : ""}`}>
              <Icon className="hidden size-7 shrink-0 text-[#e31e24] sm:block" strokeWidth={1.8} />
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl">{value}</p>
                <p className="mt-1 text-xs text-[#1b3b4b]/85">{label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className={`${container} py-10 sm:py-14`}>
        <div className="grid items-center gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <p className={eyebrow}>Produk Unggulan</p>
            <h2 className={`mt-3 ${heading}`}>Produk pilihan untuk setiap kebutuhan.</h2>
            <p className="mt-3 max-w-md leading-relaxed text-[#1b3b4b]/85">Temukan beragam potongan ayam segar, beku, dan olahan siap masak.</p>
            <Link href="/produk" className={`${primaryButton} mt-5`}>Lihat Semua Produk <ArrowRight className="size-4" /></Link>
          </Reveal>
          <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PRODUCTS.map((product) => (
              <StaggerItem key={product.title}>
                <Link href="/produk" className="group flex h-full flex-col items-start rounded-2xl border border-[#1b3b4b]/10 bg-white p-3 shadow-sm shadow-[#1b3b4b]/5 transition hover:-translate-y-1 hover:border-[#e31e24]/40 hover:shadow-md">
                  <img src={product.image} alt="" loading="lazy" className="h-20 w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-105 sm:h-24" />
                  <div className="mt-2 flex w-full flex-1 items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold sm:text-sm">{product.title}</h3>
                    <ArrowUpRight className="size-3.5 shrink-0 text-[#e31e24]" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className={`${container} pb-10 sm:pb-14`}>
        <Reveal className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0d1f2a] to-[#1b3b4b] px-6 pt-8 text-white sm:px-9 sm:pt-9 lg:py-10">
          <div aria-hidden="true" className="bg-cold-grid pointer-events-none absolute inset-0 opacity-35" />
          <div className="relative grid items-center gap-7 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
            <div className="relative z-10">
              <h2 className={heading}>Siap memenuhi kebutuhan bisnis Anda?</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">Konsultasikan pasokan B2B Anda bersama Alfar Butcher.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={buildWhatsappUrl("Halo Alfar Butcher, saya ingin konsultasi pasokan B2B.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#111d24] transition hover:bg-[#f8f7f4]">Sales B2B <ArrowUpRight className="size-4" /></a>
                <a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-white/30 px-5 py-3 text-sm font-semibold transition hover:bg-white/10">Tur Pabrik 3D <ArrowUpRight className="size-4" /></a>
              </div>
              <a href={siteConfig.foodmart.linktreeUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs text-white/75 transition hover:text-white"><Store className="size-4" /> Alfar Foodmart <ArrowUpRight className="size-3.5" /></a>
              <Link href="/fasilitas-produksi" className="ml-4 inline-flex items-center gap-1.5 text-xs text-white/75 transition hover:text-white">Lihat fasilitas produksi <ArrowRight className="size-3.5" /></Link>
            </div>
            <div className="relative -mb-12 rotate-[-5deg] rounded-[22px] border-4 border-white/20 bg-white p-4 text-[#111d24] shadow-2xl lg:mb-[-78px] lg:mt-[-8px] sm:p-5">
              <div className="flex items-center gap-2 border-b border-[#1b3b4b]/10 pb-3">
                <img src="/images/logos/logo-circle-duotone.png" alt="" className="size-8 object-contain" />
                <p className="font-display text-sm font-extrabold">Alur Produksi Alfar Butcher</p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {PROCESS.map(({ icon: Icon, title, label }) => (
                  <div key={title} className="rounded-xl bg-[#f8f7f4] p-3">
                    <Icon className="size-4 text-[#e31e24]" />
                    <p className="mt-2 font-display text-lg font-extrabold tabular-nums">{label}</p>
                    <p className="mt-0.5 text-[11px] text-[#1b3b4b]/80">{title}</p>
                  </div>
                ))}
              </div>
              <div aria-hidden="true" className="h-12 lg:h-20" />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
