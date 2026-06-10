import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-[10px] tracking-[0.3em] uppercase text-chic-rose mb-4">404</p>
      <h1 className="font-serif text-[clamp(2.5rem,6vw,4rem)] font-light text-chic-sepia mb-4 tracking-[0.05em]">
        Page Not Found
      </h1>
      <div className="w-10 h-px bg-chic-blush mb-6 mx-auto" />
      <p className="text-[14px] text-chic-sepia-light leading-relaxed max-w-sm mb-10">
        The story you&apos;re looking for may have moved. Return to the front pages.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-chic-sepia border border-chic-sepia px-6 py-3 hover:bg-chic-sepia hover:text-chic-cream transition-all duration-300"
      >
        Back to The Chic
      </Link>
    </div>
  );
}
