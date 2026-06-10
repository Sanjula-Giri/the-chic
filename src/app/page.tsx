import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES, getArticlesByCategory } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Marquee } from "@/components/Marquee";
import { RibbonBadge } from "@/components/RibbonBadge";

export default function HomePage() {
  const featured = ARTICLES.find((a) => a.featured)!;
  const latest = ARTICLES.filter((a) => !a.featured).slice(0, 4);
  const beautyArticles = getArticlesByCategory("Beauty").slice(0, 3);
  const cultureArticles = getArticlesByCategory("Culture").slice(0, 2);
  const historyArticles = getArticlesByCategory("History").slice(0, 2);

  return (
    <>
      <Marquee />

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="max-w-[1200px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-center min-h-[580px]">

        {/* Hero image */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
          <Link href={`/articles/${featured.slug}`} className="block w-full h-full">
            <div
              className={`w-full h-full bg-gradient-to-br ${featured.coverGradient} flex items-center justify-center card-img-zoom`}
            >
              <div className="text-center opacity-30">
                <span className="font-serif text-8xl text-chic-sepia block">✦</span>
                <span className="font-serif text-lg italic text-chic-sepia tracking-widest mt-2 block">
                  Editorial
                </span>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </Link>
          <RibbonBadge label="Cover Story" />
        </div>

        {/* Hero content */}
        <div className="py-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-chic-rose" />
            <span className="text-[10px] tracking-[0.25em] uppercase text-chic-rose font-medium">
              {featured.category}
            </span>
          </div>

          <h1 className="font-serif text-[clamp(2rem,4vw,3.25rem)] font-light leading-[1.08] text-chic-sepia mb-6 tracking-[0.02em]">
            {featured.title.split(" — ").map((part, i) => (
              <span key={i}>
                {i > 0 && <span className="text-chic-rose italic"> — {part}</span>}
                {i === 0 && part}
              </span>
            ))}
          </h1>

          <div className="w-12 h-px bg-chic-blush mb-6" />

          <p className="text-[14px] leading-[1.9] text-chic-sepia-light mb-6 max-w-[380px]">
            {featured.excerpt}
          </p>

          <div className="flex items-center gap-3 text-[11px] text-chic-rose tracking-[0.1em] mb-8">
            <span>{featured.author.name}</span>
            <span>◆</span>
            <span>{featured.date}</span>
          </div>

          <Link
            href={`/articles/${featured.slug}`}
            className="inline-flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-chic-sepia border border-chic-sepia px-6 py-3 hover:bg-chic-sepia hover:text-chic-cream transition-all duration-300 group"
          >
            Read the Story
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>

      {/* ── LATEST STORIES ───────────────────────────── */}
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeading title="Latest Stories" />
      </div>
      <div className="max-w-[1200px] mx-auto px-6 pb-16 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 stagger-children">
        {latest.map((article) => (
          <div key={article.slug} className="fade-up opacity-0" style={{ animationFillMode: "forwards" }}>
            <ArticleCard article={article} />
          </div>
        ))}
      </div>

      {/* ── INTERSTITIAL QUOTE ───────────────────────── */}
      <div className="bg-chic-sepia py-16 px-6 text-center my-4">
        <p className="font-serif text-[clamp(1.5rem,3vw,2.25rem)] font-light italic text-chic-cream leading-relaxed max-w-2xl mx-auto">
          &ldquo;Effortless confidence is always in style.&rdquo;
        </p>
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="w-8 h-px bg-chic-blush opacity-50" />
          <span className="text-[9px] tracking-[0.3em] uppercase text-chic-blush opacity-70">The Chic</span>
          <div className="w-8 h-px bg-chic-blush opacity-50" />
        </div>
      </div>

      {/* ── BEAUTY DISPATCH ──────────────────────────── */}
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeading title="Beauty Dispatch" />
      </div>
      <div className="max-w-[1200px] mx-auto px-6 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {beautyArticles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>

      {/* ── SPLIT: CULTURE + HISTORY ─────────────────── */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-20">
          <div>
            <SectionHeading title="Culture" />
            <div className="grid grid-cols-1 gap-6">
              {cultureArticles.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
          <div>
            <SectionHeading title="From the Archive" />
            <div className="grid grid-cols-1 gap-6">
              {historyArticles.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
