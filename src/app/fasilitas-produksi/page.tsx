import { ArrowUpRight, Box } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { PageVisual } from "@/components/PageVisual";
import { siteConfig } from "@/data/siteConfig";
import { ProductionFlow } from "@/components/ProductionFlow";
import { PRODUCTION_ZONES } from "@/data/production";

export const metadata: Metadata = {
  title: "Fasilitas & Standar Produksi",
  description: "Fasilitas pabrik Alfar Butcher di Soreang, Bandung dan tur layout pabrik 3D.",
};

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
        <ProductionFlow />
      </section>

      <section className="inner-container pt-2 pb-9 sm:pt-3 sm:pb-12">
        <Reveal className="relative overflow-hidden rounded-[26px] brand-dark p-5 text-white sm:p-7">
          <div aria-hidden="true" className="bg-cold-grid absolute inset-0 opacity-35" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_.8fr]">
            <div><h2 className="inner-heading">Jelajahi layout pabrik kami secara 3D.</h2><p className="mt-3 text-sm leading-relaxed text-white/80">Putar, zoom, dan tinjau penempatan area produksi langsung dari browser.</p><a href={siteConfig.plant3dUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#111d24] hover:bg-[#f8f7f4]">Luncurkan Visualisasi 3D <ArrowUpRight className="size-4 text-[#e31e24]" /></a></div>
            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/20 bg-white/8 p-4">
              {PRODUCTION_ZONES.map(({ icon: Icon, title }) => <div key={title} className="flex items-center gap-2 rounded-xl bg-white/10 p-3 text-xs"><Icon className="size-4 shrink-0 text-white" />{title}</div>)}
              <div className="flex items-center justify-center rounded-xl bg-white/10 p-2"><Box className="size-6" /></div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
