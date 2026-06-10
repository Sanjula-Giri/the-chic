import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { ARTICLES, getArticleBySlug, ArticleSection } from "@/lib/articles";
import { AuthorCard } from "@/components/AuthorCard";
import { ArticleCard } from "@/components/ArticleCard";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

function ArticleBodySection({ section }: { section: ArticleSection }) {
  if (section.type === "paragraph") {
    return (
      <p className="text-[15px] leading-[1.95] text-chic-sepia-light mb-6">
        {section.text}
      </p>
    );
  }

  if (section.type === "pullquote") {
    return (
      <blockquote className="my-10 pl-6 border-l-2 border-chic-blush relative">
        <div
          className="pull-quote-mark absolute -top-4 left-2 select-none pointer-events-none"
          aria-hidden="true"
        >
          &ldquo;
        </div>
        <p className="font-serif text-[1.45rem] font-light leading-snug text-chic-sepia italic pl-6">
          {section.text}
        </p>
      </blockquote>
    );
  }

  if (section.type === "subheading") {
    return (
      <h2 className="font-serif text-[1.4rem] font-light text-chic-sepia mt-10 mb-4 tracking-[0.04em]">
        {section.text}
      </h2>
    );
  }

  return null;
}

export default function ArticlePage({ params }: Props) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  ).slice(0, 3);

  return (
    <>
      {/* Hero image */}
      <div className="relative w-full" style={{ height: "clamp(300px, 50vw, 520px)" }}>
        <div
          className={`w-full h-full bg-gradient-to-br ${article.coverGradient} flex items-center justify-center`}
        >
          <div className="text-center opacity-20">
            <span className="font-serif text-[8rem] text-chic-sepia block leading-none">✦</span>
          </div>
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-chic-cream via-transparent to-transparent" />
      </div>

      {/* Article body */}
      <div className="max-w-[700px] mx-auto px-6 -mt-12 relative z-10 pb-20">

        {/* Back button */}
        <Link
          href={`/${article.category.toLowerCase()}`}
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-chic-rose hover:text-chic-sepia transition-colors duration-200 mb-8"
        >
          <ArrowLeft size={12} />
          {article.category}
        </Link>

        {/* Category badge */}
        <span className="category-badge mb-5 inline-block">
          {article.category}
        </span>

        {/* Title */}
        <h1 className="font-serif text-[clamp(2rem,5vw,3.1rem)] font-light leading-[1.08] text-chic-sepia mb-6 tracking-[0.01em]">
          {article.title}
        </h1>

        {/* Excerpt / deck */}
        <p className="font-serif text-[1.1rem] font-light italic text-chic-sepia-light leading-relaxed mb-8">
          {article.excerpt}
        </p>

        {/* Author + meta */}
        <AuthorCard
          author={article.author}
          date={article.date}
          readTime={article.readTime}
        />

        {/* Prose body */}
        <div className="mt-10">
          {article.body.map((section, i) => (
            <ArticleBodySection key={i} section={section} />
          ))}
        </div>

        {/* Author bio */}
        <div className="mt-14 pt-8 border-t border-dotted border-chic-blush">
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 text-chic-cream font-serif text-lg"
              style={{ background: "linear-gradient(135deg, #E5C1B9, #BA8D84)" }}
            >
              {article.author.initials}
            </div>
            <div>
              <p className="text-[11px] tracking-[0.15em] uppercase text-chic-rose mb-1">About the author</p>
              <p className="text-[13px] font-semibold text-chic-sepia tracking-[0.05em] mb-1">{article.author.name}</p>
              <p className="text-[12px] leading-relaxed text-chic-sepia-light">{article.author.bio}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related articles */}
      {related.length > 0 && (
        <div className="border-t border-[rgba(186,141,132,0.2)] bg-chic-blush-soft/30">
          <div className="max-w-[1200px] mx-auto px-6 py-16">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-8 bg-chic-blush" />
              <h2 className="font-serif text-xl font-light tracking-[0.12em] text-chic-sepia">
                More from {article.category}
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-[rgba(229,193,185,0.5)] to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
