interface RibbonBadgeProps {
  label: string;
  variant?: "dark" | "rose";
}

export function RibbonBadge({ label, variant = "dark" }: RibbonBadgeProps) {
  const bg = variant === "rose" ? "bg-chic-rose" : "bg-chic-sepia";

  return (
    <div
      className={`ribbon-badge ${bg} text-chic-cream`}
      aria-label={label}
    >
      {label}
    </div>
  );
}
