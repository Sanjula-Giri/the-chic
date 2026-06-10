const MARQUEE_ITEMS = [
  "Fashion", "Beauty", "Culture", "History",
  "Style",  "Art",    "Film",    "Archive",
  "Fashion", "Beauty", "Culture", "History",
  "Style",  "Art",    "Film",    "Archive",
];

export function Marquee() {
  return (
    <div
      className="overflow-hidden border-y border-[rgba(186,141,132,0.2)] py-2.5"
      aria-hidden="true"
    >
      <div className="marquee-track">
        {MARQUEE_ITEMS.map((item, i) => (
          <span key={i} className="flex items-center gap-3">
            <span className="text-[10px] tracking-[0.2em] uppercase text-chic-rose font-medium">
              {item}
            </span>
            <span className="text-chic-blush text-[8px]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
