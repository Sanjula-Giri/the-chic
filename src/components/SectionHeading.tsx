interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeading({ title, subtitle, centered = false }: SectionHeadingProps) {
  if (centered) {
    return (
      <div className="text-center py-8">
        <div className="flex items-center justify-center gap-4 mb-2">
          <div className="h-px w-12 bg-chic-blush" />
          <h2 className="font-serif text-[1.75rem] font-light tracking-[0.12em] text-chic-sepia">{title}</h2>
          <div className="h-px w-12 bg-chic-blush" />
        </div>
        {subtitle && (
          <p className="text-[11px] tracking-[0.2em] uppercase text-chic-rose mt-1">{subtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 py-6">
      <div className="h-px w-12 bg-chic-blush flex-shrink-0" />
      <h2 className="font-serif text-[1.75rem] font-light tracking-[0.1em] text-chic-sepia whitespace-nowrap">{title}</h2>
      <div className="h-px flex-1 bg-gradient-to-r from-[rgba(229,193,185,0.5)] to-transparent" />
    </div>
  );
}
