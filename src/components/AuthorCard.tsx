import { Author } from "@/lib/articles";

interface AuthorCardProps {
  author: Author;
  date: string;
  readTime: string;
}

export function AuthorCard({ author, date, readTime }: AuthorCardProps) {
  return (
    <div className="flex items-center gap-4 py-5 border-y border-dotted border-chic-blush">
      {/* Avatar */}
      <div
        className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 text-chic-cream font-serif text-base"
        style={{ background: "linear-gradient(135deg, #E5C1B9, #BA8D84)" }}
        aria-hidden="true"
      >
        {author.initials}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-chic-sepia">
          {author.name}
        </p>
        <p className="text-[11px] text-chic-rose mt-0.5 tracking-[0.04em]">
          {author.title}
        </p>
      </div>

      {/* Date & reading time */}
      <div className="text-right hidden sm:block">
        <p className="text-[11px] text-chic-sepia-light tracking-[0.06em]">{date}</p>
        <p className="text-[10px] text-chic-rose mt-0.5 tracking-[0.1em]">{readTime}</p>
      </div>
    </div>
  );
}
