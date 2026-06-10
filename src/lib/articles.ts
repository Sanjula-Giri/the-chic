// src/lib/articles.ts

export type Category = "Fashion" | "Beauty" | "Culture" | "History";

export interface Author {
  name: string;
  initials: string;
  title: string;
  bio: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  author: Author;
  date: string;
  readTime: string;
  featured: boolean;
  coverGradient: string;
  body: ArticleSection[];
}

export type ArticleSection =
  | { type: "paragraph"; text: string }
  | { type: "pullquote"; text: string }
  | { type: "subheading"; text: string };

export const AUTHORS: Record<string, Author> = {
  isabelle: {
    name: "Isabelle Fontaine",
    initials: "IF",
    title: "Fashion Director",
    bio: "Isabelle has covered haute couture from Paris for over a decade. She believes fashion is the most democratic of the arts.",
  },
  celeste: {
    name: "Céleste Morel",
    initials: "CM",
    title: "Beauty Editor",
    bio: "Céleste writes about beauty as philosophy. She is based between Paris and London and is rarely without red lipstick.",
  },
  margaux: {
    name: "Margaux Delacroix",
    initials: "MD",
    title: "History & Culture Correspondent",
    bio: "Margaux holds a doctorate in women's history from Sciences Po. She believes every garment is a primary source.",
  },
  adrienne: {
    name: "Adrienne Villeneuve",
    initials: "AV",
    title: "Culture Critic",
    bio: "Adrienne writes at the intersection of art, feminism, and style. Her first book is forthcoming from Éditions Gallimard.",
  },
  priya: {
    name: "Priya Ramanathan",
    initials: "PR",
    title: "Contributing Editor",
    bio: "Priya writes on global fashion history, textiles, and the politics of dress from her base in Mumbai and New York.",
  },
};

export const ARTICLES: Article[] = [
  {
    slug: "the-return-of-quiet-luxury",
    title: "The Return of Quiet Luxury — and What It Truly Means",
    excerpt:
      "In a world saturated with logos and maximalism, the most powerful statement a woman can make is the refusal to shout.",
    category: "Fashion",
    author: AUTHORS.isabelle,
    date: "June 2026",
    readTime: "8 min read",
    featured: true,
    coverGradient: "from-[#C8BEB9] to-[#A89590]",
    body: [
      {
        type: "paragraph",
        text: "There is a particular kind of woman who has always understood that the most subversive thing she can do is to appear perfectly, almost boringly, composed. She wears cashmere the colour of heavy cream. Her shoes are Italian, unadorned, resolute. You might not immediately notice her. That is precisely the point.",
      },
      {
        type: "paragraph",
        text: "Quiet luxury — that now-ubiquitous phrase — did not spring from a TikTok trend. It was always there, waiting. In the understated wardrobe of a certain kind of Parisian woman who never needed to declare her taste because she simply possessed it. In the halls of institutions where women of substance dressed in a way that communicated authority through restraint, not excess.",
      },
      {
        type: "pullquote",
        text: "The woman who dresses quietly is not hiding. She is refusing to perform for anyone but herself.",
      },
      {
        type: "subheading",
        text: "The Cultural Exhaustion That Preceded It",
      },
      {
        type: "paragraph",
        text: "What makes this moment different, fashion historians argue, is the cultural exhaustion that precedes it. After years of branded loudness — logos on logos, maximalism as personality — the pendulum was always going to swing. And when it did, it swung decisively toward the elegant, the considered, and the lasting.",
      },
      {
        type: "paragraph",
        text: "The wardrobe is not simply about clothes. It is about the decision to exist on your own terms. To curate rather than accumulate. To invest in pieces that will outlast trends because they were never of the trend to begin with. A well-cut blazer in a neutral tone. A silk blouse that does everything without asking for anything.",
      },
      {
        type: "paragraph",
        text: "This is not minimalism for its own sake. It is intention — and that, ultimately, is the most luxurious thing of all. The woman who builds her wardrobe this way is not making a fashion statement. She is making a life statement, and she has chosen to make it quietly.",
      },
    ],
  },
  {
    slug: "the-french-manicure-renaissance",
    title: "The French Manicure Is Having a Renaissance — On Its Own Terms",
    excerpt:
      "From bridal suites to street style, the classic returns transformed, subversive, and utterly relevant.",
    category: "Beauty",
    author: AUTHORS.celeste,
    date: "May 2026",
    readTime: "5 min read",
    featured: false,
    coverGradient: "from-[#D4BEB8] to-[#C4A09A]",
    body: [
      {
        type: "paragraph",
        text: "The French manicure was dismissed for years as the province of the early 2000s, of mall salons and bridesmaids. Then, quietly — as the best reinventions always happen — it returned. Not as nostalgia, but as conversation.",
      },
      {
        type: "paragraph",
        text: "Today's iteration is something else entirely. The tips are elongated, sometimes reversed, occasionally in sage or rose-beige instead of the clinical white of its predecessor. Nail artists in London and Seoul are stretching the form while honouring the architecture. The result feels both ancient and absolutely now.",
      },
      {
        type: "pullquote",
        text: "The nail is a small canvas. What you choose to do with it says more than you might think.",
      },
      {
        type: "paragraph",
        text: "There is something philosophically interesting about the French manicure's return. It was considered passé precisely because it was everywhere — then it disappeared, aged, and returned as something you might encounter on a runway or in the pages of the most discerning style publications.",
      },
      {
        type: "paragraph",
        text: "What it represents now is a kind of knowing restraint. The woman who wears the French manicure in 2026 is not unaware of its history. She is in conversation with it — and that, in beauty as in fashion, is the most interesting place to be.",
      },
    ],
  },
  {
    slug: "coco-chanel-politics-of-simplicity",
    title: "Coco Chanel and the Revolutionary Politics of Simplicity",
    excerpt:
      "A century after she liberated women's bodies from the corset, her ideas are still the most radical in the room.",
    category: "History",
    author: AUTHORS.margaux,
    date: "April 2026",
    readTime: "11 min read",
    featured: false,
    coverGradient: "from-[#BFB8A8] to-[#A09888]",
    body: [
      {
        type: "paragraph",
        text: "In 1916, Gabrielle Bonheur Chanel did something that no designer before her had dared: she made poverty chic. Borrowing jersey fabric from her lover's sporting wardrobe, she constructed garments that hung from the shoulder rather than armoured the body. Women could move. Women could breathe. Women could, for the first time in decades of fashion history, simply be.",
      },
      {
        type: "paragraph",
        text: "The backlash was immediate and it was snobbishly predictable. Proper women, the old guard insisted, wore structure. They wore statement. They wore discomfort as a badge of social rank. Chanel's response was to sell out every single thing she made.",
      },
      {
        type: "pullquote",
        text: "Fashion fades, only style remains the same. She understood this when it was not yet fashionable to understand it.",
      },
      {
        type: "subheading",
        text: "The Little Black Dress as Manifesto",
      },
      {
        type: "paragraph",
        text: "What Chanel gave women was not merely a new silhouette. She gave them the right to be taken seriously in a form that did not require them to perform an exaggerated femininity. The little black dress — that masterwork of democratic dressing — was her manifesto made fabric: accessible to many, refined by anyone who wore it well.",
      },
      {
        type: "paragraph",
        text: "A century later, we return to her ideas not out of reverence but out of recognition. In every conversation about quiet luxury, intentional dressing, and the rejection of performative fashion, her shadow falls long and certain.",
      },
    ],
  },
  {
    slug: "women-of-impressionism",
    title: "The Women the Impressionists Forgot — And Those Who Never Forgot Themselves",
    excerpt:
      "Beyond Monet's gardens and Renoir's luncheons, a generation of women painters remade what art could be.",
    category: "Culture",
    author: AUTHORS.adrienne,
    date: "March 2026",
    readTime: "9 min read",
    featured: false,
    coverGradient: "from-[#C2BDB4] to-[#A8A09A]",
    body: [
      {
        type: "paragraph",
        text: "Ask someone to name an Impressionist and they will say Monet. Degas. Renoir. Perhaps, if they have spent time in a museum, Pissarro or Sisley. They will almost certainly not say Berthe Morisot, though she showed at all but one of the Impressionist exhibitions. They will not say Mary Cassatt, though her paintings of domestic intimacy are among the most emotionally precise works of the movement.",
      },
      {
        type: "pullquote",
        text: "Morisot painted women as subjects of their own lives, not objects of men's reveries. That was the revolution.",
      },
      {
        type: "paragraph",
        text: "Berthe Morisot's brushwork was faster, freer, and more emotionally urgent than many of her contemporaries'. She painted women reading, nursing, standing in gardens — not as symbols of bourgeois domesticity but as people inhabiting full interior lives. The critic who called her work 'charming' was missing the point by roughly the distance of a century.",
      },
      {
        type: "paragraph",
        text: "To revisit these paintings now is to see them in full: not footnotes to the movement, but its nerve centre. The Impressionist revolution was partly theirs. It is time the story caught up.",
      },
    ],
  },
  {
    slug: "scent-as-memoir",
    title: "Scent as Memoir: How Perfume Becomes the Most Personal Archive",
    excerpt:
      "Every bottle holds a story. In the age of signature fragrance, wearing a scent is an act of autobiography.",
    category: "Beauty",
    author: AUTHORS.celeste,
    date: "May 2026",
    readTime: "6 min read",
    featured: false,
    coverGradient: "from-[#D4BEB8] to-[#B89590]",
    body: [
      {
        type: "paragraph",
        text: "There is a perfume I wore at twenty-two that I cannot smell without returning — viscerally, almost painfully — to a particular apartment in Lyon with the windows always open onto a courtyard of wet cobblestones. The scent was not remarkable. A department store floral, discontinued now. But it carries an entire year of my life in its sillage.",
      },
      {
        type: "paragraph",
        text: "Perfumers talk about this phenomenon with the reverence it deserves. Of all the senses, smell is the most directly wired to the limbic system — the brain's seat of emotion and memory. A scent bypasses analysis and arrives, whole and unmediated, as feeling.",
      },
      {
        type: "pullquote",
        text: "To choose a fragrance deliberately is to write a line of autobiography in a medium that cannot lie.",
      },
      {
        type: "paragraph",
        text: "The modern perfume landscape has never been more interesting, or more personal. Niche houses have made interiority their brand, creating scents designed not to appeal to everyone but to speak precisely to someone. The woman who wears Carnal Flower is not the woman who wears Shalimar, and both know it.",
      },
      {
        type: "paragraph",
        text: "In choosing our scent, we are not choosing a smell. We are choosing a self — or at least, the self we intend to carry with us into each room we enter.",
      },
    ],
  },
  {
    slug: "the-sari-global-stage",
    title: "The Sari and the Global Stage: A Fabric That Has Always Known Its Worth",
    excerpt:
      "Five meters of unstitched cloth. Six thousand years of history. And a political statement hiding in plain sight.",
    category: "Culture",
    author: AUTHORS.priya,
    date: "June 2026",
    readTime: "10 min read",
    featured: false,
    coverGradient: "from-[#C2BDB4] to-[#A09898]",
    body: [
      {
        type: "paragraph",
        text: "In diplomatic photographs, in award ceremonies, in the corridors of parliaments, the sari appears with a regularity that Western fashion journalism has only recently begun to treat with the attention it deserves. This is, of course, an oversight that says more about the limitations of that journalism than about the garment itself.",
      },
      {
        type: "paragraph",
        text: "The sari predates recorded history. Figurines from the Indus Valley Civilisation, some five thousand years old, show women draped in fabric that scholars identify as the garment's earliest ancestor. It has, in other words, been doing this considerably longer than the blazer.",
      },
      {
        type: "pullquote",
        text: "A woman in a sari is not making a cultural statement. She is simply dressed. That is the point.",
      },
      {
        type: "subheading",
        text: "Philosophy in Five Metres",
      },
      {
        type: "paragraph",
        text: "What makes the sari remarkable is its fundamental philosophy. It is unstructured. It drapes, it wraps, it accommodates the body rather than demanding the body accommodate it. In that sense, perhaps, it was always ahead of fashion.",
      },
    ],
  },
  {
    slug: "ballerina-bun-deconstructed",
    title: "The Ballerina Bun, Deconstructed: Why This Silhouette Never Leaves",
    excerpt:
      "From the Royal Opera House to the runway, the sleek updo endures as the ultimate expression of effortful effortlessness.",
    category: "Fashion",
    author: AUTHORS.isabelle,
    date: "April 2026",
    readTime: "5 min read",
    featured: false,
    coverGradient: "from-[#C8BEB9] to-[#B0A09A]",
    body: [
      {
        type: "paragraph",
        text: "The ballerina bun is not actually worn by most ballerinas the way we imagine. In class, yes — tight, pinned, unforgiving. But offstage, the aesthetic is looser, more lived-in, the chignon that suggests disciplined beauty without announcing it. This is, precisely, what makes it so eternally covetable.",
      },
      {
        type: "paragraph",
        text: "Fashion's relationship with the ballet is long and occasionally overwrought. But the bun — that particular silhouette — transcends trend because it transcends image. It is functional. It is architectural. It reveals the neck, elevates the posture, and suggests, without quite stating, a person who moves through the world with intention.",
      },
      {
        type: "pullquote",
        text: "The woman with the perfect low bun has made a choice that is simultaneously practical and philosophical.",
      },
      {
        type: "paragraph",
        text: "On the runway, its reinterpretations are endless: loose tendrils at Valentino, severe centre-parts at Jacquemus, embellished with pins and pearls at Simone Rocha. Each version speaks to the same underlying truth — that the pulled-back face, the elongated neckline, the visible architecture of bone and hair working together, is one of fashion's most reliable forms of beauty.",
      },
    ],
  },
  {
    slug: "diane-de-poitiers",
    title: "Diane de Poitiers: The Original Power Dressing Icon the History Books Underestimated",
    excerpt:
      "She was twenty years older than a king and wore his heart like a jewel. Her wardrobe was her armour.",
    category: "History",
    author: AUTHORS.margaux,
    date: "February 2026",
    readTime: "12 min read",
    featured: false,
    coverGradient: "from-[#BFB8A8] to-[#A09888]",
    body: [
      {
        type: "paragraph",
        text: "In 1536, when Henry II of France was twenty-eight and in the full vigour of his reign, his favourite companion was Diane de Poitiers, a woman of forty-seven who had already outlived a husband and raised her children to adulthood. That she retained Henry's devotion for the remaining years of his life was not, as her enemies insisted, the work of dark arts. It was the work of extraordinary intelligence, extraordinary physical discipline, and an understanding of power so sophisticated that it still reads as modern.",
      },
      {
        type: "pullquote",
        text: "She wore black and white in an era of elaborate colour — not from mourning, but from an understanding that simplicity is its own power.",
      },
      {
        type: "paragraph",
        text: "Diane de Poitiers understood something that many who have written about her have missed: that a woman of true authority does not need the costume of authority. She wore black and white throughout her later years — a radical aesthetic choice in an era of Venetian reds and Tudor gold.",
      },
      {
        type: "paragraph",
        text: "Her legacy is not, as posterity has sometimes suggested, merely romantic. It is political. She was the most powerful woman in France for more than two decades. She dressed the part she had written herself.",
      },
    ],
  },
  {
    slug: "the-power-of-the-red-lip",
    title: "The Power of the Red Lip: A Political History of the Most Loaded Colour in Beauty",
    excerpt:
      "From ancient Egypt to protest marches to post-pandemic liberation, red lipstick has always meant something.",
    category: "Beauty",
    author: AUTHORS.celeste,
    date: "March 2026",
    readTime: "7 min read",
    featured: false,
    coverGradient: "from-[#D4BEB8] to-[#C0908A]",
    body: [
      {
        type: "paragraph",
        text: "In 1912, suffragists marching down Fifth Avenue wore red lipstick as a deliberate act of defiance. The colour had long been associated — mostly by men who disapproved of it — with immorality, with excess, with women who wanted too much. The suffragists understood this perfectly. That was why they wore it.",
      },
      {
        type: "paragraph",
        text: "The red lip is the most politically charged object in the beauty canon. Its history runs from ancient Egypt, where both men and women coloured their lips with ochre, through the courts of Elizabeth I, whose white face and red mouth became the original power look, to the lipstick rationing protests of the Second World War.",
      },
      {
        type: "pullquote",
        text: "Every era gets the red lip it deserves. Ours, apparently, requires several.",
      },
      {
        type: "paragraph",
        text: "Today's red lip landscape is deliberately plural. There is the cool blue-red of the Nineties revival, the warm brick-red of old Hollywood, the sheer stain of the no-makeup makeup movement. Each is a different conversation, a different woman, a different refusal to be invisible.",
      },
    ],
  },
  {
    slug: "mary-quant-and-the-mini",
    title: "Mary Quant and the Skirt That Changed Everything",
    excerpt:
      "It was ten inches above the knee. It was liberation cut on the bias. And it was entirely hers.",
    category: "History",
    author: AUTHORS.margaux,
    date: "January 2026",
    readTime: "9 min read",
    featured: false,
    coverGradient: "from-[#BFB8A8] to-[#9A9488]",
    body: [
      {
        type: "paragraph",
        text: "In 1965, Mary Quant shortened a skirt to ten inches above the knee and named it after her favourite car. The miniskirt was not, as some have argued, designed for men. It was designed for women who wanted to run, to dance, to take the stairs two at a time, to exist in a body that was finally, actually theirs.",
      },
      {
        type: "paragraph",
        text: "Quant herself was unambiguous about this. The miniskirt, she said, was about freedom: 'It was the girls on the street who did it. I was simply in time with what they wanted.' The designer as conduit rather than dictator — a revolutionary philosophy in an industry that had long told women what they were going to wear.",
      },
      {
        type: "pullquote",
        text: "She didn't design for women. She designed with them. That was the revolution.",
      },
      {
        type: "paragraph",
        text: "Quant died in 2023, but her influence is visible in every fashion house that claims to prioritise women's actual lives over spectacle. The miniskirt was not just a garment. It was a declaration that women's bodies were their own.",
      },
    ],
  },
  {
    slug: "the-new-quiet-perfumery",
    title: "The New Quiet Perfumery: Why the Most Interesting Scents Now Smell Like Almost Nothing",
    excerpt:
      "A movement away from projection and toward presence is redefining what it means for a fragrance to be memorable.",
    category: "Beauty",
    author: AUTHORS.celeste,
    date: "June 2026",
    readTime: "6 min read",
    featured: false,
    coverGradient: "from-[#D4BEB8] to-[#B89898]",
    body: [
      {
        type: "paragraph",
        text: "There is a new category in perfumery that does not have a name yet, though it probably deserves one. It encompasses fragrances that are almost imperceptible — skin scents, they are sometimes called, or second-skin perfumes — that sit so close to the body that only the person wearing them, and anyone they embrace, is aware of them.",
      },
      {
        type: "paragraph",
        text: "This is, in the context of perfumery's history, deeply unusual. Fragrance has traditionally been about projection — about filling a room, leaving a trail, being remembered in absentia. The great Orientals and Chypres of the twentieth century were architectural in their ambition.",
      },
      {
        type: "pullquote",
        text: "The most intimate scent is the one that only reveals itself to those already close to you.",
      },
      {
        type: "paragraph",
        text: "The new quietness is not timidity. It is selectivity. These fragrances do not perform for rooms; they speak to individuals. In an era of performative everything, there is something genuinely subversive about a perfume that insists on privacy.",
      },
    ],
  },
  {
    slug: "the-fashion-of-morning-rituals",
    title: "Getting Dressed at Dawn: The Fashion of Morning Rituals",
    excerpt:
      "How we dress in the early hours — alone, unwatched, unhurried — reveals more about our relationship with clothing than any public appearance.",
    category: "Fashion",
    author: AUTHORS.isabelle,
    date: "June 2026",
    readTime: "6 min read",
    featured: false,
    coverGradient: "from-[#C8BEB9] to-[#A89898]",
    body: [
      {
        type: "paragraph",
        text: "The most honest moment in a woman's relationship with clothes is the one that happens before anyone else is awake. The morning ritual — the standing before the wardrobe, the reaching for something, the putting it back — is where fashion meets psychology in its most unguarded form.",
      },
      {
        type: "paragraph",
        text: "Style editors and therapists agree, perhaps unexpectedly, on this: the way we dress when no one is watching reveals more about our true aesthetic than any public appearance. The woman who puts on good lingerie alone, who smooths her good cashmere before she leaves the house, who dresses as if the day matters before the day has given her a reason to believe it — she is the most stylish woman in any room.",
      },
      {
        type: "pullquote",
        text: "Dress for yourself first. The confidence this creates is the most persuasive thing you can wear.",
      },
      {
        type: "paragraph",
        text: "The morning ritual is also where intention lives. The woman who makes conscious choices at six in the morning — not rushed, not reactive, but deliberate — moves through the rest of the day differently. This is not about fashion as armour, but fashion as preparation. There is a difference.",
      },
    ],
  },
];

export function getArticlesByCategory(category: Category): Article[] {
  return ARTICLES.filter((a) => a.category === category);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export const CATEGORIES: { name: Category; slug: string; tagline: string }[] = [
  { name: "Fashion", slug: "fashion", tagline: "Elegance as a way of being" },
  { name: "Beauty", slug: "beauty", tagline: "Ritual, radiance & romance" },
  { name: "Culture", slug: "culture", tagline: "Art, film & the feminine gaze" },
  { name: "History", slug: "history", tagline: "The women who shaped everything" },
];
