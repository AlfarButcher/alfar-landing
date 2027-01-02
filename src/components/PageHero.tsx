import type { ReactNode } from "react";
import { Reveal } from "@/components/MotionPrimitives";
import { PageVisual } from "@/components/PageVisual";

export const heroPrimary = "inline-flex items-center justify-center gap-2 rounded-xl brand-red px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c1151b]";
export const heroSecondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-[#1b3b4b]/20 px-5 py-3 text-sm font-semibold text-[#111d24] transition hover:border-[#e31e24] hover:text-[#e31e24]";

export function PageHero({
  title,
  description,
  image,
  alt,
  children,
}: {
  title: ReactNode;
  description: string;
  image: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <section className="inner-hero">
      <div className="inner-container inner-hero-layout">
        <Reveal className="min-w-0">
          <h1 className="inner-title">{title}</h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#1b3b4b]/80 sm:text-lg">{description}</p>
          <div className="mt-6 flex flex-wrap gap-2">{children}</div>
        </Reveal>
        <PageVisual image={image} alt={alt} />
      </div>
    </section>
  );
}
