"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Store,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/MotionPrimitives";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

export function ContactClient() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [segment, setSegment] = useState("HoReCa (Hotel / Resto / Cafe)");
  const [needs, setNeeds] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const salesWhatsappUrl = buildWhatsappUrl("Halo Alfar Butcher, saya ingin menanyakan pasokan B2B.");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const msg = [
      "Halo Tim B2B Alfar Butcher,",
      `Nama: ${name}`,
      `Usaha/Perusahaan: ${company || "-"}`,
      `No. WhatsApp: ${phone}`,
      `Segmen: ${segment}`,
      `Kebutuhan Produk & Estimasi Volume: ${needs}`,
    ].join("\n");

    setSubmitted(true);
    window.open(buildWhatsappUrl(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="inner-page">
      <section className="inner-hero">
        <div className="inner-container">
          <Reveal className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <h1 className="inner-title">Penawaran <span className="brand-gradient-text">B2B.</span></h1>
              <p className="mt-3 text-sm leading-relaxed text-[#1b3b4b]/85 sm:text-base">Sampaikan produk dan estimasi volume. Tim Sales B2B siap membantu.</p>
            </div>
            <a href={salesWhatsappUrl} target="_blank" rel="noopener noreferrer" className="flex w-fit items-center gap-3 rounded-xl border border-[#1b3b4b]/10 bg-white px-3 py-2 shadow-sm transition hover:border-[#e31e24]/40">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl brand-icon"><Phone className="size-4" /></div>
              <div><p className="text-xs text-[#1b3b4b]/75">Sales B2B</p><p className="font-display text-sm font-bold">{siteConfig.whatsappDisplay}</p></div>
              <ArrowUpRight className="ml-2 size-4 text-[#e31e24]" />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="inner-container pb-9 sm:pb-12">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
          {/* Form */}
          <div className="min-w-0">
            <form
              onSubmit={handleSubmit}
              className="space-y-3 rounded-[24px] border border-[#1b3b4b]/10 brand-card p-4 shadow-sm sm:p-5"
            >
              <h2 className="font-display text-lg font-extrabold">Detail kebutuhan</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rfq-name"
                    className="block text-sm font-semibold text-[#1b3b4b]"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="rfq-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="mt-1.5 w-full rounded-xl border border-[#1b3b4b]/15 bg-[#f8f7f4]/70 px-3 py-2.5 text-sm text-[#111d24] focus:border-[#e31e24] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rfq-company"
                    className="block text-sm font-semibold text-[#1b3b4b]"
                  >
                    Nama Usaha / Perusahaan
                  </label>
                  <input
                    id="rfq-company"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Restoran / Katering / Retail"
                    className="mt-1.5 w-full rounded-xl border border-[#1b3b4b]/15 bg-[#f8f7f4]/70 px-3 py-2.5 text-sm text-[#111d24] focus:border-[#e31e24] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rfq-phone"
                    className="block text-sm font-semibold text-[#1b3b4b]"
                  >
                    Nomor WhatsApp *
                  </label>
                  <input
                    id="rfq-phone"
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xx-xxxx-xxxx"
                    className="mt-1.5 w-full rounded-xl border border-[#1b3b4b]/15 bg-[#f8f7f4]/70 px-3 py-2.5 text-sm text-[#111d24] focus:border-[#e31e24] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rfq-segment"
                    className="block text-sm font-semibold text-[#1b3b4b]"
                  >
                    Segmen Bisnis
                  </label>
                  <select
                    id="rfq-segment"
                    value={segment}
                    onChange={(e) => setSegment(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1b3b4b]/15 bg-[#f8f7f4]/70 px-3 py-2.5 text-sm text-[#111d24] focus:border-[#e31e24] focus:bg-white focus:outline-none"
                  >
                    <option>HoReCa (Hotel / Resto / Cafe)</option>
                    <option>Modern Trade / Q-Commerce</option>
                    <option>Katering Industri / MBG</option>
                    <option>Distributor / Grosir</option>
                    <option>Custom Cut / Maklon</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-needs"
                  className="block text-sm font-semibold text-[#1b3b4b]"
                >
                  Produk &amp; Estimasi Kebutuhan *
                </label>
                <textarea
                  id="rfq-needs"
                  rows={3}
                  required
                  value={needs}
                  onChange={(e) => setNeeds(e.target.value)}
                  placeholder="Contoh: BSB 500gr 200 pack/minggu, Middle Wing 100 kg/minggu, kirim ke Bandung Kota..."
                  className="mt-1.5 w-full rounded-xl border border-[#1b3b4b]/15 bg-[#f8f7f4]/70 px-3 py-2.5 text-sm text-[#111d24] focus:border-[#e31e24] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl brand-red px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#e31e24]/25 transition hover:bg-[#c1151b] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Kirim Permintaan via WhatsApp</span>
              </button>

              {submitted && (
                <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800 border border-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Ringkasan penawaran telah dibuka di WhatsApp. Tim B2B Alfar
                    Butcher akan segera merespons.
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Info Column */}
          <div className="space-y-3">
            <div className="space-y-3 rounded-[24px] brand-dark p-4 text-white sm:p-5">
              <h2 className="font-display text-lg font-extrabold">
                Lokasi &amp; Kontak Pabrik
              </h2>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5a5f]" />
                  <span>{siteConfig.addressFull}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#ff5a5f]" />
                  <a href={salesWhatsappUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">{siteConfig.whatsappDisplay}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#ff5a5f]" />
                  <span>{siteConfig.email}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5a5f]" />
                  <span>{siteConfig.operatingHours}</span>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/18"
                >
                  <span>Buka di Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#1b3b4b]/10 brand-wash p-4 shadow-sm">
              <div className="flex items-center gap-2 text-[#e31e24]">
                <Store className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Kanal Ritel Harian
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-extrabold text-[#111d24]">
                {siteConfig.foodmart.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#1b3b4b]/75">
                {siteConfig.foodmart.description}
              </p>
              <a
                href={siteConfig.foodmart.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#e31e24] hover:underline"
              >
                <span>Kunjungi Linktree {siteConfig.foodmart.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
