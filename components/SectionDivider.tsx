export function SectionDivider() {
  return (
    <div className="relative flex w-full flex-col items-center overflow-hidden">
      <div className="h-px w-full bg-gold/40" />
      <img
        src="/assets/patterns/mehrab-border.webp"
        alt=""
        loading="lazy"
        className="h-10 w-full object-cover opacity-80"
      />
      <div className="h-px w-full bg-gold/40" />
    </div>
  );
}
