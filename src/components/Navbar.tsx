"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SPRING_SNAPPY } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang" },
  { href: "/produk", label: "Produk" },
  { href: "/fasilitas-produksi", label: "Fasilitas" },
  { href: "/kemitraan", label: "Kemitraan" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Dark hero pages start translucent over dark navy; inner pages start over light paper
  const hasDarkHero =
    pathname === "/" || pathname === "/fasilitas-produksi";

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 36);
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isLightMode = scrolled || !hasDarkHero;

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4">
        <motion.nav
          aria-label="Navigasi Utama"
          layout
          transition={SPRING_SNAPPY}
          className={`pointer-events-auto mx-auto flex items-center justify-between transition-colors duration-300 ${
            scrolled
              ? "glass-pill max-w-4xl rounded-full px-3 py-2 sm:px-4"
              : hasDarkHero
                ? "max-w-7xl rounded-2xl bg-transparent px-1 py-2.5"
                : "max-w-7xl rounded-2xl bg-white/80 backdrop-blur-md border border-[#1b3b4b]/10 px-4 py-2.5"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e31e24]"
          >
            <img
              src={
                isLightMode
                  ? "/images/logos/logo-circle-duotone.png"
                  : "/images/logos/logo-circle-red.png"
              }
              alt="Logo Alfar Butcher"
              className={`transition-all duration-300 ${
                scrolled ? "h-9 w-9" : "h-10 w-10"
              }`}
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-[15px] font-extrabold tracking-tight transition-colors ${
                  isLightMode ? "text-[#111d24]" : "text-white"
                }`}
              >
                ALFAR <span className="text-[#e31e24]">BUTCHER</span>
              </span>
              <span
                className={`text-[10px] font-medium tracking-[0.14em] uppercase mt-0.5 transition-colors ${
                  isLightMode ? "text-[#1b3b4b]/65" : "text-white/60"
                }`}
              >
                Soreang · Bandung
              </span>
            </div>
          </Link>

          {/* Desktop Center Nav with Spring Sliding Indicator */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                    active
                      ? isLightMode
                        ? "text-[#111d24]"
                        : "text-white"
                      : isLightMode
                        ? "text-[#1b3b4b]/75 hover:text-[#111d24]"
                        : "text-white/70 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_SNAPPY}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        isLightMode
                          ? "bg-[#1b3b4b]/[0.08] border border-[#1b3b4b]/10"
                          : "bg-white/14 border border-white/15"
                      }`}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <Link
              href="/kontak"
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#e31e24] px-4 py-2 text-[13px] font-semibold text-white shadow-sm shadow-[#e31e24]/30 transition-all hover:bg-[#c1151b] hover:shadow-md hover:shadow-[#e31e24]/35"
            >
              <span>Penawaran B2B</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full md:hidden transition-colors ${
                isLightMode
                  ? "bg-[#1b3b4b]/8 text-[#111d24]"
                  : "bg-white/12 text-white"
              }`}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Frosted Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={SPRING_SNAPPY}
              className="pointer-events-auto glass-pill mt-2.5 overflow-hidden rounded-3xl p-3 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[#1b3b4b] text-white"
                          : "text-[#111d24] hover:bg-[#1b3b4b]/6"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/kontak"
                  className="mt-1 flex items-center justify-center gap-1.5 rounded-2xl bg-[#e31e24] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <span>Minta Penawaran B2B</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
