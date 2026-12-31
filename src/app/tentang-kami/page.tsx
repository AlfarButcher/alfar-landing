import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Cpu,
  MapPin,
  ShieldCheck,
  Store,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil Alfar Butcher — pabrik manufaktur pengolahan daging ayam di Soreang, Kabupaten Bandung, terhubung dengan ekosistem ritel Alfar Foodmart.",
};

const CORE_VALUES = [
  {
    title: "Kejujuran Bobot & Gramasi",
    desc: "Setiap potongan dikontrol melalui standar gramasi Alfar (±5 gr) dengan timbangan terverifikasi dan pencatatan digital.",
  },
  {
    title: "Disiplin Rantai Dingin",
    desc: "Pengendalian suhu tanpa putus mulai dari penerimaan bahan baku segar, pembekuan cepat ABF, hingga penyimpanan Cold Storage.",
  },
  {
    title: "Higiene & Kepatuhan Halal",
    desc: "Penerapan SOP sanitasi ruang produksi berkala serta komitmen penuh terhadap standar kehalalan proses pangan.",
  },
  {
    title: "Ketertelusuran Digital (ERP)",
    desc: "Operasional pabrik dijalankan di atas sistem ERP internal untuk memantau SPK, penyusutan bobot, hingga stok per kartu media.",
  },
];

export default function TentangKamiPage() {
  return (
    <div className="bg-[#f8f7f4] pt-28 pb-24">
      {/* Header Editorial */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e31e24]">
            Tentang Alfar Butcher
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111d24] sm:text-5xl leading-[1.08]">
            Manufaktur Pengolahan Protein Hewani dari{" "}
            <span className="font-editorial italic font-normal text-[#1b3b4b]">
              Soreang, Kabupaten Bandung.
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#1b3b4b]/80 sm:text-lg">
            Alfar Butcher hadir untuk menjawab kebutuhan industri kuliner dan
            ritel modern akan pasokan daging ayam yang{" "}
            <strong className="text-[#111d24]">
              higienis, seragam dalam potongan dan gramasi, serta stabil setiap
              hari
            </strong>
            . Kami menggabungkan keahlian butcher terlatih dengan fasilitas
            rantai dingin dan sistem manajemen produksi ERP internal.
          </p>
        </Reveal>

        {/* Visual Split Card */}
        <Reveal delay={0.08} className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#1b3b4b] p-8 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                <MapPin className="h-3.5 w-3.5 text-[#ff5a5f]" />
                {siteConfig.locationShort}
              </span>
              <Building2 className="h-5 w-5 text-white/50" />
            </div>
            <div className="my-10 flex justify-center">
              <img
                src="/images/logos/logo-circle-red.png"
                alt="Alfar Butcher Mark"
                className="h-32 w-32 drop-shadow-2xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums">
                  {siteConfig.stats.dailyCapacity}
                </p>
                <p className="text-xs text-white/65">Kapasitas Olah Harian</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums">
                  {siteConfig.stats.activeSkus}
                </p>
                <p className="text-xs text-white/65">Varian Produk Aktif</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#1b3b4b]/10 bg-white p-8 shadow-sm">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#111d24]">
                Visi &amp; Misi Operasional
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1b3b4b]/80">
                Menjadi mitra manufaktur pengolahan daging ayam paling andal di
                Jawa Barat yang mengedepankan transparansi bobot, keamanan
                pangan, dan inovasi rantai pasok digital.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#111d24]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e31e24]" />
                  <span>
                    Menyediakan potongan daging ayam segar &amp; beku presisi
                    (Boneless BSB/BSL, Karkas, Parting, Giling &amp; Marinasi)
                    untuk B2B, HoReCa, dan Modern Trade.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e31e24]" />
                  <span>
                    Menjaga kualitas nutrisi dan kesegaran melalui fasilitas Air
                    Blast Freezer (ABF) serta Cold Storage bersuhu stabil.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e31e24]" />
                  <span>
                    Mendukung kebutuhan ritel harian masyarakat melalui sinergi
                    erat bersama jaringan{" "}
                    <strong>{siteConfig.foodmart.name}</strong>.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#1b3b4b]/10 pt-6">
              <Link
                href="/fasilitas-produksi"
                className="inline-flex items-center gap-2 rounded-full bg-[#1b3b4b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d1f2a]"
              >
                <span>Lihat Fasilitas &amp; Tur 3D</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.foodmart.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1b3b4b]/15 bg-[#f8f7f4] px-5 py-2.5 text-sm font-semibold text-[#111d24] transition hover:border-[#e31e24] hover:text-[#e31e24]"
              >
                <Store className="h-4 w-4 text-[#e31e24]" />
                <span>Kanal Ritel {siteConfig.foodmart.name}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <Reveal className="mb-8">
          <h2 className="font-display text-2xl font-extrabold text-[#111d24] sm:text-3xl">
            4 Pilar Kerja Alfar Butcher
          </h2>
        </Reveal>
        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((val, idx) => (
            <StaggerItem key={val.title}>
              <div className="h-full rounded-3xl border border-[#1b3b4b]/10 bg-white p-6 shadow-sm">
                <span className="font-display text-xs font-extrabold text-[#e31e24]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-extrabold text-[#111d24]">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#1b3b4b]/75">
                  {val.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Certifications & ERP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <StaggerGroup className="grid gap-5 md:grid-cols-3">
          {siteConfig.certifications.map((cert) => (
            <StaggerItem key={cert.code}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#1b3b4b]/10 bg-white p-6 shadow-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#1b3b4b] px-3 py-1 text-[11px] font-bold tracking-wider text-white">
                      {cert.code}
                    </span>
                    {cert.code === "ERP" ? (
                      <Cpu className="h-5 w-5 text-[#e31e24]" />
                    ) : (
                      <ShieldCheck className="h-5 w-5 text-[#e31e24]" />
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-[#111d24]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#1b3b4b]/75">
                    {cert.detail}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
}
