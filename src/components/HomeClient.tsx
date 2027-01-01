"use client";

import {
  ArrowRight, ArrowUpRight, Box, Check, ClipboardCheck, Factory, PackageCheck,
  Scale, Snowflake, Store,
} from "lucide-react";
import Link from "next/link";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

const ADVANTAGES = [
  { icon: Scale, title: "Potongan Presisi", description: "Gramasi konsisten sesuai spesifikasi kebutuhan bisnis Anda." },
  { icon: Snowflake, title: "Rantai Dingin", description: "Pembekuan cepat dan penyimpanan pada suhu terkontrol." },
  { icon: ClipboardCheck, title: "Kontrol Kualitas", description: "Pengecekan mutu dari penerimaan hingga pengemasan." },
  { icon: PackageCheck, title: "Pasokan Terencana", description: "Produk segar dan beku untuk berbagai kebutuhan operasional." },
];

const PRODUCTS = [
  { title: "Boneless Dada", description: "BSB · 250 gr, 500 gr, 1 kg", image: "/images/products/dada-boneless.jpg", category: "Boneless" },
  { title: "Boneless Paha", description: "BSL · Fresh & Frozen", image: "/images/products/paha-boneless.jpg", category: "Boneless" },
  { title: "Ayam Utuh & Potong", description: "Karkas · Potong 8 & 10", image: "/images/products/ayam-potong.jpg", category: "Karkas" },
  { title: "Middle Wing", description: "Parting · Frozen", image: "/images/products/middle-wing.jpg", category: "Parting" },
  { title: "Chicken Saikoro", description: "Potongan dadu siap olah", image: "/images/products/chicken-saikoro.jpg", category: "Olahan" },
  { title: "Daging Ayam Giling", description: "250 gr, 500 gr, 1 kg", image: "/images/products/daging-giling.png", category: "Giling" },
];

const STATS = [
  { value: siteConfig.stats.dailyCapacity, label: "Kapasitas olah harian" },
  { value: siteConfig.stats.activeSkus, label: "Varian produk" },
  { value: siteConfig.stats.gramasiTolerance, label: "Toleransi gramasi" },
  { value: siteConfig.stats.coldStorageTemp, label: "Suhu cold storage" },
];

const PROCESS = [
  { title: "Penerimaan & QC", label: "0–4°C", icon: ClipboardCheck },
  { title: "Cutting & Gramasi", label: "±5 gr", icon: Scale },
  { title: "Air Blast Freezer", label: siteConfig.stats.abfTemp, icon: Snowflake },
  { title: "Packing & Cold Storage", label: siteConfig.stats.coldStorageTemp, icon: PackageCheck },
];

const container = "mx-auto max-w-7xl px-5 sm:px-8 lg:px-10";
const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[46px] lg:leading-[1.12]";
const eyebrow = "text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]";
const primaryButton = "group inline-flex items-center justify-center gap-2 rounded-full bg-[#e31e24] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#c1151b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e31e24]";
const secondaryButton = "group inline-flex items-center justify-center gap-2 rounded-full border border-[#1b3b4b]/20 px-6 py-3.5 text-sm font-semibold text-[#111d24] transition hover:border-[#e31e24] hover:text-[#e31e24]";

export function HomeClient() {
  return (
    <div className="bg-white text-[#111d24]">
      <section className="bg-[#f8f7f4] pt-28 pb-10 sm:pt-36 lg:pt-36 lg:pb-14">
        <div className={container}>
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal className="max-w-xl">
              <p className={eyebrow}>Alfar Butcher · Soreang, Bandung</p>
              <h1 className="mt-5 font-display text-[42px] font-extrabold leading-[1.09] tracking-[-0.055em] sm:text-[58px] lg:text-[65px]">
                Potongan presisi.<br />
                <span className="font-editorial font-normal italic text-[#e31e24]">Rantai dingin</span> terjaga.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#1b3b4b]/80 sm:text-lg">
                Mitra manufaktur pengolahan daging ayam segar dan beku untuk HoReCa, modern trade, katering, dan ritel. Dari proses produksi hingga pasokan, kualitas selalu menjadi prioritas.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/produk" className={primaryButton}>
                  Lihat Produk <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                  <Box className="size-4" /> Tur Pabrik 3D <ArrowUpRight className="size-4" />
                </a>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#1b3b4b]/12 pt-5 text-xs font-medium text-[#1b3b4b]/80">
                <span className="flex items-center gap-1.5"><Check className="size-4 text-[#e31e24]" /> Fresh & Frozen</span>
                <span className="flex items-center gap-1.5"><Check className="size-4 text-[#e31e24]" /> Traceability batch</span>
                <span className="flex items-center gap-1.5"><Check className="size-4 text-[#e31e24]" /> Pasokan B2B</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative min-w-0 pb-8 sm:pb-10">
              <div className="relative h-[350px] overflow-hidden rounded-[28px] bg-[#1b3b4b] shadow-xl shadow-[#1b3b4b]/10 sm:h-[480px] lg:h-[530px]">
                <img src="/images/landing/poultry-production.webp" alt="Ilustrasi proses produksi daging ayam di fasilitas pengolahan modern" fetchPriority="high" className="h-full w-full object-cover object-[58%_center]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f2a]/65 via-transparent to-transparent" />
                <div className="absolute bottom-12 left-5 right-5 text-white sm:bottom-14 sm:left-7">
                  <p className="text-xs font-medium text-white/80">Ilustrasi proses produksi</p>
                  <p className="mt-1 font-display text-xl font-bold sm:text-2xl">Terjaga di setiap proses.</p>
                </div>
              </div>
              <div className="glass-light-float absolute bottom-0 right-3 flex items-center gap-4 rounded-2xl p-4 sm:right-6 sm:px-6 sm:py-5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#1b3b4b] text-white"><Snowflake className="size-6" /></div>
                <div>
                  <p className="text-xs font-medium text-[#1b3b4b]/75">Air Blast Freezer</p>
                  <p className="font-display text-2xl font-extrabold tracking-tight">{siteConfig.stats.abfTemp}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Keunggulan Alfar Butcher" className="border-y border-[#1b3b4b]/10 bg-white">
        <StaggerGroup className={`${container} grid grid-cols-1 gap-y-7 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0 lg:py-11`}>
          {ADVANTAGES.map(({ icon: Icon, title, description }, index) => (
            <StaggerItem key={title} className={`flex gap-3.5 sm:px-4 lg:px-5 ${index > 0 ? "lg:border-l lg:border-[#1b3b4b]/10" : "lg:pl-0"}`}>
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f8f7f4] text-[#e31e24]"><Icon className="size-5" strokeWidth={1.8} /></div>
              <div>
                <h2 className="font-display text-sm font-extrabold">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-[#1b3b4b]/75">{description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className={`${container} py-16 sm:py-24 lg:py-28`}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative overflow-hidden rounded-[28px] border border-[#1b3b4b]/10 bg-[#f8f7f4]">
            <div className="grid grid-cols-2 gap-2 p-3 sm:p-5">
              <div className="overflow-hidden rounded-2xl bg-white"><img src="/images/products/dada-boneless.jpg" alt="Fillet dada ayam Alfar Butcher" loading="lazy" className="aspect-square w-full object-contain" /></div>
              <div className="overflow-hidden rounded-2xl bg-white"><img src="/images/products/ayam-utuh.jpg" alt="Ayam utuh Alfar Butcher" loading="lazy" className="aspect-square w-full object-contain" /></div>
              <div className="flex flex-col justify-between rounded-2xl bg-[#1b3b4b] p-5 text-white sm:p-7">
                <img src="/images/logos/logo-square-duotone.png" alt="Logo Alfar Butcher" loading="lazy" className="h-14 w-14 object-contain sm:h-19 sm:w-19" />
                <p className="mt-4 font-display text-lg font-bold leading-tight sm:text-2xl">Alfar Butcher</p>
              </div>
              <div className="overflow-hidden rounded-2xl bg-white"><img src="/images/products/paha-boneless.jpg" alt="Fillet paha ayam Alfar Butcher" loading="lazy" className="aspect-square w-full object-contain" /></div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className={eyebrow}>Tentang Kami</p>
            <h2 className={`mt-3 ${heading}`}>Kualitas yang konsisten, untuk bisnis yang terus tumbuh.</h2>
            <p className="mt-5 text-base leading-relaxed text-[#1b3b4b]/80">Berbasis di Soreang, Kabupaten Bandung, Alfar Butcher mengolah dan menyediakan berbagai potongan daging ayam dengan standar produksi dan rantai dingin yang terkontrol.</p>
            <ul className="mt-6 space-y-3.5 text-sm font-medium text-[#1b3b4b]">
              {["Spesifikasi potongan sesuai kebutuhan dapur dan industri", "Pengolahan, pengemasan, dan penyimpanan terintegrasi", "Dukungan pasokan untuk bisnis dan ritel"].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3"><Check className="mt-0.5 size-4 shrink-0 text-[#e31e24]" />{benefit}</li>
              ))}
            </ul>
            <Link href="/tentang-kami" className="group mt-8 inline-flex items-center gap-2 font-semibold text-[#e31e24] hover:text-[#c1151b]">
              Kenali Alfar Butcher <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-label="Kapasitas dan standar produksi" className="bg-[#1b3b4b] text-white">
        <StaggerGroup className={`${container} grid grid-cols-2 gap-y-8 py-10 sm:py-14 lg:grid-cols-4`}>
          {STATS.map((stat, index) => (
            <StaggerItem key={stat.label} className={`px-4 sm:px-6 ${index === 1 || index === 3 ? "border-l border-white/15" : ""} ${index === 2 ? "lg:border-l lg:border-white/15" : ""}`}>
              <p className="font-display text-[30px] font-extrabold tracking-tight tabular-nums sm:text-4xl lg:text-[42px]">{stat.value}</p>
              <p className="mt-2 text-xs text-white/75 sm:text-sm">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="bg-[#f8f7f4] py-16 sm:py-24 lg:py-28">
        <div className={container}>
          <Reveal className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-xl">
              <p className={eyebrow}>Katalog Utama</p>
              <h2 className={`mt-3 ${heading}`}>Produk pilihan untuk setiap kebutuhan.</h2>
              <p className="mt-4 text-base text-[#1b3b4b]/80">Jelajahi berbagai pilihan potongan segar, beku, dan olahan ayam.</p>
            </div>
            <Link href="/produk" className={secondaryButton}>Semua {siteConfig.stats.activeSkus} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
          </Reveal>
          <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {PRODUCTS.map((product) => (
              <StaggerItem key={product.title} className="h-full">
                <Link href="/produk" className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#1b3b4b]/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#1b3b4b]/10 focus-visible:outline-2 focus-visible:outline-[#e31e24]">
                  <div className="relative overflow-hidden bg-white">
                    <img src={product.image} alt={product.title} loading="lazy" className="mx-auto h-52 w-full object-contain transition-transform duration-500 group-hover:scale-105 sm:h-56" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#f8f7f4] px-3 py-1 text-xs font-semibold text-[#1b3b4b]">{product.category}</span>
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3 border-t border-[#1b3b4b]/8 px-5 py-5">
                    <div>
                      <h3 className="font-display text-lg font-extrabold">{product.title}</h3>
                      <p className="mt-1 text-sm text-[#1b3b4b]/75">{product.description}</p>
                    </div>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#1b3b4b]/15 transition group-hover:border-[#e31e24] group-hover:bg-[#e31e24] group-hover:text-white"><ArrowUpRight className="size-4" /></span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className={`${container} py-16 sm:py-24`}>
        <Reveal className="relative overflow-hidden rounded-[30px] bg-[#0d1f2a] px-6 py-9 text-white sm:p-12 lg:p-14">
          <div aria-hidden="true" className="bg-cold-grid pointer-events-none absolute inset-0 opacity-55" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">Kemitraan & Fasilitas</p>
              <h2 className={`mt-4 ${heading}`}>Pasokan andal untuk setiap langkah bisnis Anda.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-white/75">Temukan solusi pasokan B2B yang sesuai dengan kebutuhan Anda atau jelajahi alur produksi kami melalui tur pabrik 3D.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={buildWhatsappUrl("Halo Alfar Butcher, saya ingin konsultasi pasokan B2B.")} target="_blank" rel="noopener noreferrer" className={primaryButton}>Sales B2B <ArrowUpRight className="size-4" /></a>
                <a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-sm font-semibold transition hover:bg-white/10"><Box className="size-4" /> Tur Pabrik 3D <ArrowUpRight className="size-4" /></a>
              </div>
              <a href={siteConfig.foodmart.linktreeUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"><Store className="size-4" /> Belanja eceran di Alfar Foodmart <ArrowUpRight className="size-3.5" /></a>
            </div>
            <div className="rounded-[22px] border border-white/15 bg-white/8 p-3 sm:p-5">
              <div className="rounded-2xl bg-white p-4 text-[#111d24] sm:p-6">
                <div className="flex items-center gap-3 border-b border-[#1b3b4b]/10 pb-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#f8f7f4] text-[#e31e24]"><Factory className="size-5" /></div>
                  <div><p className="font-display font-extrabold">Alur Produksi</p><p className="text-xs text-[#1b3b4b]/75">Ringkasan fasilitas Alfar Butcher</p></div>
                </div>
                <div className="mt-4 space-y-2.5">
                  {PROCESS.map(({ icon: Icon, title, label }) => (
                    <div key={title} className="flex items-center gap-3 rounded-xl bg-[#f8f7f4] p-3">
                      <Icon className="size-5 shrink-0 text-[#1b3b4b]" strokeWidth={1.8} />
                      <span className="flex-1 text-xs font-semibold sm:text-sm">{title}</span>
                      <span className="shrink-0 text-xs font-bold tabular-nums text-[#e31e24] sm:text-sm">{label}</span>
                    </div>
                  ))}
                </div>
                <Link href="/fasilitas-produksi" className="mt-5 flex items-center justify-between text-sm font-semibold text-[#1b3b4b] hover:text-[#e31e24]">Lihat fasilitas produksi <ArrowRight className="size-4" /></Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
