"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { PRODUCTION_ZONES } from "@/data/production";

export function ProductionFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const zoneList = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = zoneList.current;
    const activeButton = list?.querySelector('[aria-pressed="true"]');
    if (!list || !activeButton || list.scrollWidth <= list.clientWidth) return;

    const listBounds = list.getBoundingClientRect();
    const buttonBounds = activeButton.getBoundingClientRect();
    if (buttonBounds.left < listBounds.left) {
      list.scrollLeft += buttonBounds.left - listBounds.left;
    } else if (buttonBounds.right > listBounds.right) {
      list.scrollLeft += buttonBounds.right - listBounds.right;
    }
  }, [activeIndex]);
  const zone = PRODUCTION_ZONES[activeIndex];
  const Icon = zone.icon;
  const nextIndex = (activeIndex + 1) % PRODUCTION_ZONES.length;

  return (
    <div>
      <div ref={zoneList} role="group" aria-label="Pilih zona produksi" className="flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-5">
        {PRODUCTION_ZONES.map(({ icon: ZoneIcon, title, temp }, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={title}
              type="button"
              aria-pressed={active}
              aria-controls="production-zone-detail"
              onClick={() => setActiveIndex(index)}
              className={`group flex min-h-[116px] min-w-[148px] shrink-0 basis-[46%] flex-col items-start justify-between gap-2 rounded-[22px] border p-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e31e24] sm:min-w-0 sm:p-4 ${active ? "brand-dark border-transparent text-white shadow-md" : "brand-card border-[#1b3b4b]/10 text-[#111d24] hover:border-[#e31e24]/35"}`}
            >
              <span className="flex w-full items-center justify-between">
                <ZoneIcon className={`size-5 ${active ? "text-white" : "text-[#e31e24]"}`} />
                <span className={`text-xs font-semibold tabular-nums ${active ? "text-white/75" : "text-[#1b3b4b]/65"}`}>0{index + 1}</span>
              </span>
              <span className="font-display text-xl font-extrabold leading-tight tracking-tight tabular-nums sm:text-2xl">{temp}</span>
              <span className="text-xs font-semibold leading-snug sm:text-sm">{title}</span>
            </button>
          );
        })}
      </div>

      <div id="production-zone-detail" aria-live="polite" className="mt-3 grid items-center gap-5 rounded-[24px] brand-wash p-5 sm:grid-cols-[auto_1fr_auto] sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl brand-icon"><Icon className="size-6" /></div>
          <p className="font-display text-3xl font-extrabold tracking-tight text-[#1b3b4b] tabular-nums sm:text-[36px]">{zone.temp}</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-extrabold">{zone.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#1b3b4b]/80">{zone.description}</p>
        </div>
        <button type="button" onClick={() => setActiveIndex(nextIndex)} className="group inline-flex w-fit items-center gap-2 rounded-xl border border-[#1b3b4b]/15 bg-white px-4 py-2.5 text-sm font-semibold transition hover:border-[#e31e24] hover:text-[#e31e24]">
          {nextIndex === 0 ? "Kembali ke awal" : "Zona berikutnya"} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className="mt-3 rounded-[22px] brand-dark p-4 text-white xl:flex xl:items-center xl:gap-6">
        <div className="flex shrink-0 items-center gap-2"><ShieldCheck className="size-6" /><h3 className="font-display text-base font-bold">Quality Assurance</h3></div>
        <ul className="mt-3 flex flex-col gap-2 text-sm text-white/85 xl:mt-0 xl:flex-row xl:flex-wrap xl:gap-x-6">
          {["Verifikasi kadar air dan bobot netto", "QC sample rutin di cold storage", "Monitoring bobot fresh hingga ABF Out"].map((item) => (
            <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0" />{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
