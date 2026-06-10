export default function Loading() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-16 animate-pulse">
      {/* Hero skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <div className="aspect-[4/5] bg-chic-blush/30 rounded-sm" />
        <div className="space-y-4">
          <div className="h-3 w-24 bg-chic-blush/40 rounded" />
          <div className="h-10 w-full bg-chic-blush/30 rounded" />
          <div className="h-10 w-4/5 bg-chic-blush/30 rounded" />
          <div className="h-px w-12 bg-chic-blush/40" />
          <div className="h-4 w-full bg-chic-blush/20 rounded" />
          <div className="h-4 w-5/6 bg-chic-blush/20 rounded" />
          <div className="h-4 w-3/4 bg-chic-blush/20 rounded" />
        </div>
      </div>
      {/* Grid skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[4/5] bg-chic-blush/25 rounded-sm" />
            <div className="h-3 w-16 bg-chic-blush/30 rounded" />
            <div className="h-5 w-full bg-chic-blush/25 rounded" />
            <div className="h-3 w-full bg-chic-blush/20 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
