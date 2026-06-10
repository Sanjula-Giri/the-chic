import Link from "next/link";
import { Article } from "@/lib/articles";
import { RibbonBadge } from "./RibbonBadge";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  showRibbon?: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  Fashion: "from-[#C8BEB9] to-[#A89590]",
  Beauty:  "from-[#D4BEB8] to-[#C4A09A]",
  Culture: "from-[#C2BDB4] to-[#A8A09A]",
  History: "from-[#BFB8A8] to-[#A09888]",
};

const CATEGORY_ICONS: Record<string, string> = {
  Fashion: "✦",
  Beauty:  "◈",
  Culture: "❧",
  History: "⊛",
};

export function ArticleCard({ article, featured = false, showRibbon = false }: ArticleCardProps) {
  const gradient = article.coverGradient || CATEGORY_COLORS[article.category] || "from-[#C8BEB9] to-[#A89590]";
  const icon = CATEGORY_ICONS[article.category] || "✦";

  return (
    <article className="group article-card-glow">
      {/* Image */}
      <Link href={`/articles/${article.slug}`} className="block relative overflow-hidden mb-4" style={{ aspectRatio: featured ? "3/4" : "4/5" }}>
        <div
          className={`w-full h-full bg-gradient-to-br ${gradient} flex items-end justify-start card-img-zoom`}
        >
          {/* Decorative placeholder interior */}
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 opacity-40">
            <span className="font-serif text-5xl text-chic-sepia">{icon}</span>
            <span className="font-serif text-sm italic text-chic-sepia tracking-widest">{article.category}</span>
          </div>
        </div>

        {/* Gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

        {showRibbon && <RibbonBadge label="Cover Story" />}
      </Link>

      {/* Meta */}
      <div>
        <p className="text-[9px] tracking-[0.22em] uppercase text-chic-rose mb-2 font-medium">
          {article.category}
        </p>
        <h3 className={`font-serif font-light leading-snug text-chic-sepia mb-2 group-hover:text-chic-rose transition-colors duration-200 ${featured ? "text-2xl" : "text-xl"}`}>
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="text-[12px] leading-relaxed text-chic-sepia-light line-clamp-2 mb-3">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-2 text-[10px] text-chic-rose tracking-[0.08em]">
          <span>{article.author.name}</span>
          <span className="w-[3px] h-[3px] rounded-full bg-chic-blush" />
          <span>{article.readTime}</span>
        </div>
      </div>
    </article>
  );
}
