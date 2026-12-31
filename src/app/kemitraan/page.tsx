import {
  ArrowRight,
  ArrowUpRight,
  Building,
  CheckCircle2,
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
    <div className="bg-[#f8f7f4] pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]">
            Kemitraan B2B &amp; HoReCa
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111d24] sm:text-5xl leading-[1.08]">
            Skema Pasokan Andal untuk{" "}
            <span className="font-editorial italic font-normal text-[#1b3b4b]">
              Pertumbuhan Bisnis Kuliner Anda.
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#1b3b4b]/80">
            Baik untuk jaringan restoran, katering bervolume tinggi, modern
            trade, maupun distributor regional, kami menyesuaikan standar
            potongan dan pengiriman dengan ritme operasional Anda.
          </p>
        </Reveal>

        {/* Segments */}
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENTS.map((seg) => {
            const Icon = seg.icon;
            return (
              <StaggerItem key={seg.title}>
                <div className="h-full rounded-3xl border border-[#1b3b4b]/10 bg-white p-6 shadow-sm">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1b3b4b]/8 text-[#1b3b4b]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-lg font-extrabold text-[#111d24]">
                    {seg.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#1b3b4b]/75">
                    {seg.desc}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* 4-Step Flow */}
        <div className="mt-20">
          <Reveal className="mb-8">
            <h2 className="font-display text-2xl font-extrabold text-[#111d24] sm:text-3xl">
              Alur Memulai Kerja Sama
            </h2>
          </Reveal>
          <StaggerGroup className="grid gap-5 md:grid-cols-4">
            {STEPS.map((st) => (
              <StaggerItem key={st.no}>
                <div className="h-full rounded-3xl border border-[#1b3b4b]/10 bg-white p-6 shadow-sm">
                  <span className="font-display text-sm font-extrabold text-[#e31e24]">
                    {st.no}
                  </span>
                  <h3 className="mt-3 font-display text-base font-extrabold text-[#111d24]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#1b3b4b]/75">
                    {st.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* FAQ */}
        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]">
              Pertanyaan Umum
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#111d24]">
              FAQ Kemitraan B2B
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1b3b4b]/75">
              Masih ada pertanyaan soal MOQ, sampel, atau pengiriman? Tim kami
              siap membantu langsung.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 rounded-full bg-[#e31e24] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c1151b]"
              >
                <span>Isi Form Penawaran</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsappUrl(
                  "Halo Alfar Butcher, saya ingin menanyakan kerja sama pasokan B2B.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1b3b4b]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#111d24] transition hover:border-[#e31e24] hover:text-[#e31e24]"
              >
                <span>WhatsApp Sales</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-4">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-3xl border border-[#1b3b4b]/10 bg-white p-6 shadow-sm"
              >
                <h3 className="flex items-start gap-2.5 font-display text-base font-extrabold text-[#111d24]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e31e24]" />
                  <span>{item.q}</span>
                </h3>
                <p className="mt-2 pl-6.5 text-sm leading-relaxed text-[#1b3b4b]/75">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
