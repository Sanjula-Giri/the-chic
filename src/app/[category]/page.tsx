import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, getArticlesByCategory, Category } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { Marquee } from "@/components/Marquee";

interface Props {
  params: { category: string };
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = CATEGORIES.find((c) => c.slug === params.category);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: `${cat.name} — The Chic`,
    description: `${cat.tagline} — The Chic Magazine`,
  };
}

const CATEGORY_BG: Record<string, string> = {
  fashion: "from-[#3D312A] to-[#5C4840]",
  beauty:  "from-[#6B3B35] to-[#8A5550]",
  culture: "from-[#3A3530] to-[#5A5048]",
  history: "from-[#2E2820] to-[#504438]",
};

const CATEGORY_DECO: Record<string, string> = {
  fashion: "✦",
  beauty:  "◈",
  culture: "❧",
  history: "⊛",
};

export default function CategoryPage({ params }: Props) {
  const cat = CATEGORIES.find((c) => c.slug === params.category);
  if (!cat) notFound();

  const articles = getArticlesByCategory(cat.name as Category);
  const [hero, ...rest] = articles;

  return (
    <>
      {/* Category header */}
      <header
        className={`bg-gradient-to-br ${CATEGORY_BG[params.category] ?? CATEGORY_BG.fashion} text-chic-cream py-20 px-6 text-center relative overflow-hidden`}
      >
        {/* Background decorative text */}
        <div
          className="absolute inset-0 flex items-center justify-center font-serif text-[20rem] font-light text-white/[0.03] select-none pointer-events-none leading-none"
          aria-hidden="true"
        >
          {CATEGORY_DECO[params.category] ?? "✦"}
        </div>

        <div className="relative z-10">
          <p className="text-[9px] tracking-[0.35em] uppercase text-chic-blush mb-4">
            The Chic
          </p>
          <h1 className="font-serif text-[clamp(3.5rem,10vw,7rem)] font-light tracking-[0.2em] uppercase leading-none mb-4">
            {cat.name}
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-px bg-chic-rose opacity-50" />
            <p className="text-[11px] tracking-[0.2em] uppercase text-chic-blush/70">
              {cat.tagline}
            </p>
            <div className="w-8 h-px bg-chic-rose opacity-50" />
          </div>
        </div>
      </header>

      <Marquee />

      {/* Hero article (first / most featured) */}
      {hero && (
        <div className="max-w-[1200px] mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
              <div
                className={`w-full h-full bg-gradient-to-br ${hero.coverGradient} flex items-center justify-center card-img-zoom`}
              >
                <div className="text-center opacity-25">
                  <span className="font-serif text-8xl text-chic-sepia block">
                    {CATEGORY_DECO[params.category]}
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div>
              <span className="text-[9px] tracking-[0.25em] uppercase text-chic-rose font-medium block mb-4">
                Featured
              </span>
              <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] font-light leading-[1.1] text-chic-sepia mb-5 tracking-[0.01em]">
                {hero.title}
              </h2>
              <div className="w-10 h-px bg-chic-blush mb-5" />
              <p className="text-[14px] leading-[1.9] text-chic-sepia-light mb-6">{hero.excerpt}</p>
              <div className="flex items-center gap-2 text-[10px] text-chic-rose tracking-[0.08em] mb-8">
                <span>{hero.author.name}</span>
                <span className="w-[3px] h-[3px] rounded-full bg-chic-blush" />
                <span>{hero.readTime}</span>
              </div>
              <a
                href={`/articles/${hero.slug}`}
                className="inline-flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-chic-sepia border border-chic-sepia px-5 py-2.5 hover:bg-chic-sepia hover:text-chic-cream transition-all duration-300"
              >
                Read the Story →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Dotted separator */}
      <div className="max-w-[1200px] mx-auto px-6">
        <hr className="chic-dotted-rule" />
      </div>

      {/* Article grid */}
      {rest.length > 0 && (
        <div className="max-w-[1200px] mx-auto px-6 py-12 pb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-chic-blush" />
            <h2 className="font-serif text-xl font-light tracking-[0.12em] text-chic-sepia">
              All {cat.name} Stories
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-[rgba(229,193,185,0.5)] to-transparent" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      )}

      {articles.length === 0 && (
        <div className="text-center py-24 text-chic-sepia-light">
          <p className="font-serif text-2xl font-light italic">More stories coming soon.</p>
        </div>
      )}
    </>
  );
}
