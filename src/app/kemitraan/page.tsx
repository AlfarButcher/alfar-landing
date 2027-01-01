import {
  ArrowRight,
  ArrowUpRight,
  Building,
  ChefHat,
  ShoppingBag,
  Truck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { buildWhatsappUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Kemitraan B2B & HoReCa",
  description:
    "Skema kerja sama pasokan daging ayam B2B Alfar Butcher untuk Modern Trade, HoReCa, Katering/MBG, Distributor, dan Custom Cut.",
};

const SEGMENTS = [
  {
    icon: ShoppingBag,
    title: "Modern Trade & Q-Commerce",
    desc: "Kemasan retail pack 250 gr, 450–550 gr, dan 1 kg dengan label rapi, gramasi seragam, dan pasokan harian terjadwal.",
  },
  {
    icon: ChefHat,
    title: "Hotel, Restoran & Cafe (HoReCa)",
    desc: "Potongan siap masak (Boneless BSB/BSL, Middle Wing, Saikoro, Dada Slice) untuk mempercepat persiapan dapur.",
  },
  {
    icon: Building,
    title: "Katering Industri & Program MBG",
    desc: "Volume stabil dengan kontrol mutu halal, ketepatan jumlah potong per kilogram, dan pengiriman pagi tepat waktu.",
  },
  {
    icon: Truck,
    title: "Distributor, Agen & Maklon",
    desc: "Dukungan pasokan curah maupun private-label / maklon pengolahan sesuai standar spesifikasi bisnis Anda.",
  },
];

const STEPS = [
  {
    no: "01",
    title: "Konsultasi Spesifikasi",
    desc: "Sampaikan jenis potongan, target gramasi, estimasi volume mingguan, dan jadwal kirim.",
  },
  {
    no: "02",
    title: "Pengiriman Sampel & Uji Masak",
    desc: "Tim kami menyiapkan sampel produk sesuai spesifikasi untuk uji kualitas di dapur Anda.",
  },
  {
    no: "03",
    title: "Penawaran & Kesepakatan",
    desc: "Penetapan skema harga B2B, jadwal PO/SPK, serta standar pengiriman rantai dingin.",
  },
  {
    no: "04",
    title: "Pasokan Rutin Terjadwal",
    desc: "Pengiriman konsisten dari pabrik Soreang dengan dukungan tim operasional responsif.",
  },
];

const FAQS = [
  {
    q: "Apakah bisa meminta potongan atau gramasi di luar katalog standar?",
    a: "Bisa. Divisi Gramasi kami melayani custom cut dan target gramasi tertentu (misalnya katsu, slice, dadu, atau potong 8/10/12) dengan kesepakatan volume minimum.",
  },
  {
    q: "Bagaimana area jangkauan pengiriman Alfar Butcher?",
    a: "Pabrik kami berlokasi di Soreang, Kabupaten Bandung, melayani pengiriman rutin Bandung Raya, Jawa Barat, hingga Jabodetabek sesuai kesepakatan jadwal.",
  },
  {
    q: "Apakah tersedia pembelian eceran untuk kebutuhan rumah tangga?",
    a: "Untuk belanja eceran harian dan frozen food, Anda dapat langsung berbelanja melalui kanal ritel resmi kami, Alfar Foodmart.",
  },
];

export default function KemitraanPage() {
  return (
    <div className="inner-page">
      <section className="inner-hero">
        <div className="inner-container grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="inner-eyebrow">Kemitraan B2B & HoReCa</p>
            <h1 className="inner-title mt-4">Pasokan andal, bisnis terus berkembang<span className="text-[#e31e24]">.</span></h1>
            <p className="mt-4 max-w-lg leading-relaxed text-[#1b3b4b]/85">Solusi daging ayam untuk restoran, katering, modern trade, dan distributor sesuai spesifikasi serta jadwal bisnis Anda.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/kontak" className="inline-flex items-center gap-2 rounded-2xl bg-[#e31e24] px-5 py-3 text-sm font-semibold text-white hover:bg-[#c1151b]">Isi Form Penawaran <ArrowRight className="size-4" /></Link>
              <a href={buildWhatsappUrl("Halo Alfar Butcher, saya ingin menanyakan kerja sama pasokan B2B.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-[#1b3b4b]/20 px-5 py-3 text-sm font-semibold hover:border-[#e31e24] hover:text-[#e31e24]">WhatsApp Sales <ArrowUpRight className="size-4" /></a>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="grid grid-cols-2 gap-3 rounded-[28px] bg-[#1b3b4b]/7 p-3 sm:p-4">
            <div className="overflow-hidden rounded-tl-[40%] rounded-tr-2xl rounded-bl-2xl rounded-br-2xl bg-white"><img src="/images/products/dada-boneless.jpg" alt="Boneless dada ayam" className="aspect-square w-full object-contain" /></div>
            <div className="flex flex-col justify-center rounded-2xl bg-[#1b3b4b] p-5 text-white sm:p-7"><Truck className="size-9" /><p className="mt-4 font-display text-xl font-bold sm:text-2xl">Pasokan B2B</p><p className="mt-1 text-sm text-white/75">Terjadwal sesuai kebutuhan.</p></div>
            <div className="flex flex-col justify-center rounded-2xl bg-white p-5 sm:p-7"><ChefHat className="size-8 text-[#e31e24]" /><p className="mt-3 font-display text-lg font-bold sm:text-2xl">Custom Cut</p><p className="mt-1 text-sm text-[#1b3b4b]/75">Spesifikasi untuk bisnis Anda.</p></div>
            <div className="overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[40%] bg-white"><img src="/images/products/ayam-potong.jpg" alt="Ayam potong Alfar Butcher" className="aspect-square w-full object-contain" /></div>
          </Reveal>
        </div>
      </section>

      <section className="inner-container py-6 sm:py-10">
        <Reveal className="mb-6"><p className="inner-eyebrow">Segmen Bisnis</p><h2 className="inner-heading mt-3">Solusi sesuai kebutuhan Anda.</h2></Reveal>
        <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENTS.map(({ icon: Icon, title, desc }) => (
            <StaggerItem key={title} className="rounded-[22px] border border-[#1b3b4b]/10 bg-white p-5 shadow-sm">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#e31e24]/8 text-[#e31e24]"><Icon className="size-5" /></span>
              <h3 className="mt-3 font-display text-base font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#1b3b4b]/75">{desc}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="inner-container py-6 sm:py-10">
        <Reveal className="rounded-[26px] bg-[#f8f7f4] p-6 sm:p-8">
          <h2 className="inner-heading">Mulai dalam empat langkah.</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.no} className="relative border-l border-[#e31e24]/25 pl-4">
                <span className="font-display text-lg font-extrabold text-[#e31e24]">{step.no}</span>
                <h3 className="mt-2 font-display text-sm font-bold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#1b3b4b]/80">{step.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="inner-container grid gap-7 py-8 sm:pb-16 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
        <Reveal>
          <p className="inner-eyebrow">Pertanyaan Umum</p>
          <h2 className="inner-heading mt-3">FAQ Kemitraan B2B.</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#1b3b4b]/80">Tim kami siap membantu kebutuhan sampel, MOQ, dan jadwal pengiriman Anda.</p>
          <Link href="/kontak" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#e31e24]">Hubungi tim kami <ArrowRight className="size-4" /></Link>
        </Reveal>
        <div className="divide-y divide-[#1b3b4b]/10 rounded-[22px] border border-[#1b3b4b]/10 px-5 shadow-sm">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-5 first:pt-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold marker:hidden [&::-webkit-details-marker]:hidden">
                {item.q}<span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e31e24]/8 text-lg text-[#e31e24] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#1b3b4b]/75">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
