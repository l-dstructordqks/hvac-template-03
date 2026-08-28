type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-2xl" : "max-w-2xl"}>
      {eyebrow && (
        <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#e51d2a]">
          {eyebrow}
        </div>
      )}

      <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.04em] text-[#172b3d] sm:text-4xl lg:text-[46px]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}