# The Chic — Digital Fashion & Culture Magazine

A pixel-perfect editorial magazine frontend built with Next.js 15, TypeScript, and Tailwind CSS. Inspired by the authority of Vogue with a distinct coquette, vintage romance, and hyper-feminine aesthetic.

---

## ✦ Design System

| Token | Value |
|---|---|
| Background / Cream | `#FDFBF7` |
| Accent / Blush | `#E5C1B9` |
| Accent / Rose | `#BA8D84` |
| Text / Sepia | `#3D312A` |
| Text / Sepia Light | `#6B5248` |
| Gold | `#C9A96E` |
| Heading Font | Cormorant Garamond (light, italic) |
| Body Font | Montserrat (300–600) |

---

## ✦ Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## ✦ Project Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout — fonts, global wrappers
│   ├── page.tsx                   # Homepage — hero, grids, sections
│   ├── globals.css                # Design tokens, animations, utilities
│   ├── loading.tsx                # Skeleton loading state
│   ├── not-found.tsx              # 404 page
│   ├── articles/
│   │   └── [slug]/
│   │       └── page.tsx           # Dynamic article view
│   └── [category]/
│       └── page.tsx               # Dynamic category landing page
├── components/
│   ├── Navbar.tsx                 # Sticky translucent navigation
│   ├── Footer.tsx                 # Newsletter, links, social
│   ├── ArticleCard.tsx            # Reusable card with hover glow
│   ├── RibbonBadge.tsx            # CSS clip-path ribbon overlay
│   ├── AuthorCard.tsx             # Author byline with avatar
│   ├── SectionHeading.tsx         # Decorated editorial section heads
│   └── Marquee.tsx                # Scrolling category ticker
└── lib/
    └── articles.ts                # All mock data — articles, authors, categories
```

---

## ✦ Pages

| Route | Description |
|---|---|
| `/` | Homepage with hero, latest stories, beauty dispatch, culture & history |
| `/fashion` | Fashion category landing with featured hero + article grid |
| `/beauty` | Beauty category landing |
| `/culture` | Culture category landing |
| `/history` | History category landing |
| `/articles/[slug]` | Full article reading experience with pull-quotes, author bio, related articles |

---

## ✦ Key Components

### `ArticleCard`
- 3:4 or 4:5 image aspect ratio
- Soft blush glow shadow on hover (`box-shadow: 0 12px 48px rgba(186,141,132,0.35)`)
- Smooth `transform: translateY(-4px)` lift
- Image zoom via `card-img-zoom` CSS class
- Category label, serif title, 2-line excerpt, author + read time

### `RibbonBadge`
- CSS `clip-path: polygon(...)` ribbon shape
- Absolutely positioned over hero images
- Dark or rose variant

### `Marquee`
- CSS `animation: marquee 30s linear infinite`
- Duplicate content for seamless loop
- Thin border-y separator

### Article Body
- Paragraph, pull-quote, and subheading section types
- Pull-quotes with oversized Cormorant Garamond `"` mark
- Left border accent in blush
- Author bio block at article end

---

## ✦ Adding Content

All content lives in `src/lib/articles.ts`. Add to the `ARTICLES` array:

```typescript
{
  slug: "my-new-article",
  title: "Article Title Here",
  excerpt: "A one-sentence editorial deck.",
  category: "Fashion",           // "Fashion" | "Beauty" | "Culture" | "History"
  author: AUTHORS.isabelle,
  date: "June 2026",
  readTime: "7 min read",
  featured: false,
  coverGradient: "from-[#C8BEB9] to-[#A89590]",
  body: [
    { type: "paragraph", text: "Opening paragraph..." },
    { type: "pullquote", text: "The memorable line." },
    { type: "subheading", text: "A Section Title" },
    { type: "paragraph", text: "Continued prose..." },
  ],
}
```

---

## ✦ Replacing Placeholder Images

The gradient placeholders in each card and article hero are ready for real images. Replace the `<div className="bg-gradient-to-br ...">` in `ArticleCard.tsx` and the category pages with Next.js `<Image>` components:

```tsx
import Image from "next/image";

<Image
  src={article.coverImage}   // add coverImage field to Article type
  alt={article.title}
  fill
  className="object-cover card-img-zoom"
/>
```

---

## ✦ Built With

- [Next.js 15](https://nextjs.org) — App Router
- [TypeScript](https://typescriptlang.org)
- [Tailwind CSS 3](https://tailwindcss.com)
- [Lucide React](https://lucide.dev)
- [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) — headings
- [Montserrat](https://fonts.google.com/specimen/Montserrat) — body

---

*"Effortless confidence is always in style."*
