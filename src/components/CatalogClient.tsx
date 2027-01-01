"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Package,
  Search,
  SlidersHorizontal,
  Store,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import {
  CATALOG_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/data/products";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

export function CatalogClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("Semua");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((item) => {
      if (selectedCategory !== "Semua" && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return `${item.name} ${item.shortName} ${item.category} ${item.gramasi} ${item.description}`
        .toLowerCase()
        .includes(q);
    });
  }, [selectedCategory, search]);

  return (
    <div className="inner-page pb-12 sm:pb-16">
      <section className="inner-hero">
       <div className="inner-container">
        <Reveal className="grid items-center gap-7 md:grid-cols-[1.1fr_.9fr] lg:gap-14">
          <div className="max-w-2xl">
            <p className="inner-eyebrow">Katalog Produk Alfar Butcher</p>
            <h1 className="inner-title mt-4">Potongan pilihan. Kualitas terstandar<span className="text-[#e31e24]">.</span></h1>
            <p className="mt-4 text-base leading-relaxed text-[#1b3b4b]/85">Produk segar, beku, dan olahan dalam kemasan retail maupun curah B2B.</p>
          </div>
          <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-[26px] bg-[#1b3b4b]/7 p-3 sm:p-5">
            {[
              ["/images/products/dada-boneless.jpg", "Boneless"],
              ["/images/products/ayam-potong.jpg", "Karkas"],
              ["/images/products/chicken-saikoro.jpg", "Olahan"],
            ].map(([image, name], index) => (
              <div key={name} className={`overflow-hidden rounded-2xl bg-white text-center ${index === 0 ? "rounded-tl-[40%]" : index === 2 ? "rounded-br-[40%]" : ""}`}>
                <img src={image} alt={name} className="aspect-square w-full object-contain" />
                <p className="pb-3 text-xs font-semibold text-[#1b3b4b]">{name}</p>
              </div>
            ))}
          </div>
        </Reveal>
       </div>
      </section>

      <section className="inner-container">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="inner-heading">Jelajahi produk.</h2>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#1b3b4b]/50" />
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari produk..." aria-label="Cari produk" className="w-full rounded-2xl border border-[#1b3b4b]/15 bg-[#f8f7f4] py-3 pl-10 pr-4 text-sm text-[#111d24] placeholder:text-[#1b3b4b]/55 focus:border-[#e31e24] focus:outline-none" />
          </div>
        </div>

        {/* Sliding Spring Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Kategori produk"
          className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl bg-[#f8f7f4] p-2"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative isolate rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "text-[#1b3b4b]/80 hover:text-[#111d24]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-cat-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 -z-10 rounded-xl bg-[#e31e24] shadow-sm"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={SPRING_SNAPPY}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#1b3b4b]/10 bg-white shadow-sm transition-shadow hover:border-[#e31e24]/35 hover:shadow-xl hover:shadow-[#1b3b4b]/[0.06]"
              >
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-white p-4 sm:h-56">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[#1b3b4b]/45">
                      <Package className="h-12 w-12" />
                      <span className="text-xs font-semibold">
                        {product.shortName}
                      </span>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-lg bg-[#f8f7f4] px-2 py-1 text-[11px] font-semibold text-[#1b3b4b]">
                    {product.category}
                  </span>
                  <span className="absolute right-3 top-3 rounded-lg bg-white/90 px-2.5 py-1 text-[10.5px] font-bold text-[#1b3b4b] border border-[#1b3b4b]/10">
                    {product.storage}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between border-t border-[#1b3b4b]/8 p-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#1b3b4b]/55">
                      {product.sku} · {product.unit}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-extrabold text-[#111d24]">
                      {product.name}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#1b3b4b]/75">
                      {product.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {product.recommendedFor.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#f8f7f4] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1b3b4b]/80 border border-[#1b3b4b]/8"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1b3b4b]/10 pt-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#1b3b4b]/50">
                        Gramasi
                      </p>
                      <p className="text-xs font-bold tabular-nums text-[#111d24]">
                        {product.gramasi}
                      </p>
                    </div>
                    <a
                      href={buildWhatsappUrl(
                        `Halo Alfar Butcher, saya ingin menanyakan harga & ketersediaan ${product.name} (${product.gramasi}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl bg-[#e31e24] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#c1151b]"
                    >
                      <span>Tanya Harga</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-3xl border border-[#1b3b4b]/10 bg-white p-12 text-center">
            <p className="font-display text-lg font-bold text-[#111d24]">
              Produk tidak ditemukan
            </p>
            <p className="mt-1 text-sm text-[#1b3b4b]/70">
              Coba kata kunci lain atau hubungi tim B2B kami untuk custom cut.
            </p>
          </div>
        )}

        {/* Custom Cut + Retail Alfar Foodmart Strip */}
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl bg-[#1b3b4b] p-7 text-white">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#ff5a5f]" />
                Custom Specification
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold">
                Butuh Potongan atau Gramasi Khusus?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Kami melayani permintaan potongan khusus (size katsu, fillet
                skin-on/skinless, potongan dadu, marinasi resep klien) sesuai
                SOP dapur bisnis Anda.
              </p>
            </div>
            <div className="mt-6">
              <a
                href={buildWhatsappUrl(
                  "Halo Alfar Butcher, saya ingin konsultasi layanan Custom Cut & gramasi khusus.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#e31e24] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c1151b]"
              >
                <span>Konsultasi Custom Cut</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#1b3b4b]/10 bg-white p-7 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e31e24]/10 px-3 py-1 text-xs font-bold text-[#e31e24]">
                <Store className="h-3.5 w-3.5" />
                Belanja Eceran &amp; Harian
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-[#111d24]">
                Kunjungi {siteConfig.foodmart.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1b3b4b]/75">
                {siteConfig.foodmart.description}
              </p>
            </div>
            <div className="mt-6">
              <a
                href={siteConfig.foodmart.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#1b3b4b]/20 bg-[#f8f7f4] px-5 py-2.5 text-sm font-semibold text-[#111d24] transition hover:border-[#e31e24] hover:text-[#e31e24]"
              >
                <span>Buka Katalog {siteConfig.foodmart.name}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
