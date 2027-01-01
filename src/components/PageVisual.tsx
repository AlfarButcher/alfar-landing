import type { ReactNode } from "react";

export function PageVisual({
  id,
  image,
  alt,
  children,
}: {
  id: string;
  image: string;
  alt: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative min-h-[260px] overflow-hidden rounded-[30px] bg-[#1b3b4b]/10 sm:min-h-[330px]">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={id} clipPathUnits="objectBoundingBox">
            <path d="M .26 0 H .94 Q 1 0 1 .11 V .65 Q 1 .72 .94 .79 L .82 .94 Q .78 1 .70 1 H .06 Q 0 1 0 .89 V .40 Q 0 .32 .06 .25 L .17 .06 Q .21 0 .26 0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="absolute inset-0 overflow-hidden bg-[#1b3b4b]" style={{ clipPath: `url(#${id})` }}>
        <img src={image} alt={alt} className="h-full w-full object-cover" />
        {children}
      </div>
    </div>
  );
}
