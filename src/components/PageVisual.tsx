export function PageVisual({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="inner-hero-visual relative min-w-0 overflow-hidden rounded-[28px] bg-[#f8f7f4] sm:rounded-[36px]">
      <img src={image} alt={alt} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}
