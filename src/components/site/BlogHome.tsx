import { useMemo, useState } from "react";
import { ArticleLayout } from "@/components/site/ArticleLayout";
import { PostCard } from "@/components/site/BlogPostCard";
import { postsForBlogHome, type BlogLang } from "@/lib/blog";
import { useT } from "@/lib/i18n";

const COPY = {
  ar: {
    kicker: "( المدونة )",
    titleA: "مدونة",
    titleB: "بوكيستا",
    sub: "أدلة وأفكار عن التواصل الداخلي وثقافة الشركات، من فريق بوكيستا.",
    read: "اقرأ المقال",
    otherLang: "بالإنجليزية",
    search: "ابحث في المدونة",
    all: "الكل",
    filterLabel: "التصنيف",
    empty: "ما لقينا مقالات تطابق بحثك.",
    clear: "امسح البحث",
  },
  en: {
    kicker: "( Blog )",
    titleA: "Bookista",
    titleB: "Blog",
    sub: "Guides and ideas on internal communications and company culture, from the Bookista team.",
    read: "Read the article",
    otherLang: "In Arabic",
    search: "Search the blog",
    all: "All",
    filterLabel: "Category",
    empty: "No articles match your search.",
    clear: "Clear search",
  },
} as const;

export function BlogHome({ locale }: { locale: BlogLang }) {
  const c = COPY[locale];
  const { t } = useT();
  const allPosts = postsForBlogHome(locale);
  const isAr = locale === "ar";
  const categories = useMemo(
    () => Array.from(new Set(allPosts.map((p) => p.category[locale]))),
    [allPosts, locale],
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const q = normalize(query);
  const posts = allPosts.filter(
    (p) =>
      (!category || p.category[locale] === category) &&
      (!q || normalize(`${p.title} ${p.excerpt} ${p.category[locale]}`).includes(q)),
  );
  // A wide first card only when it keeps the two-column rows even (odd count, 3 or more).
  const featureFirst = posts.length >= 3 && posts.length % 2 === 1;

  return (
    <ArticleLayout
      locale={locale}
      alternateHref={isAr ? "/en/blog" : "/ar/blog"}
      ctaHref={`/request-a-project?lang=${locale}`}
    >
      <section className="bg-pearl border-b border-haze py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <p className="text-sm md:text-base text-pink font-medium">{c.kicker}</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl md:text-7xl text-ink leading-[1.1]">
            {c.titleA} <span className="text-pink">{c.titleB}</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-ink/80 max-w-2xl">{c.sub}</p>
        </div>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 md:px-12 pt-10 md:pt-12" data-blog-tools>
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          <label className="relative flex-1 max-w-xl">
            <span className="sr-only">{c.search}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-5 h-5 w-5 text-ink/45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={c.search}
              data-blog-search
              className="w-full rounded-full border border-ink/20 bg-white ps-13 pe-5 py-3.5 text-base text-ink placeholder:text-ink/45 outline-none transition-colors focus:border-pink focus:ring-2 focus:ring-pink/20"
            />
          </label>
          <div role="group" aria-label={c.filterLabel} className="flex flex-wrap items-center gap-2">
            {[null, ...categories].map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat ?? "all"}
                  type="button"
                  aria-pressed={active}
                  data-blog-filter={cat ?? ""}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-ink/20 bg-white text-ink hover:border-pink hover:text-pink"
                  }`}
                >
                  {cat ?? c.all}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 md:px-12 pt-8 pb-12 md:pb-16">
        {posts.length === 0 && (
          <div data-blog-empty className="rounded-3xl border border-dashed border-ink/20 px-8 py-14 text-center">
            <p className="text-lg text-ink/70">{c.empty}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory(null);
              }}
              className="mt-4 text-sm font-medium text-pink underline underline-offset-4"
            >
              {c.clear}
            </button>
          </div>
        )}
        <ul className="grid md:grid-cols-2 gap-6 md:gap-8">
          {posts.map((post, i) => (
            <li
              key={post.path}
              className={featureFirst && i === 0 ? "md:col-span-2" : undefined}
              data-blog-post
              data-category={post.category[locale]}
              data-text={`${post.title} ${post.excerpt} ${post.category[locale]}`}
            >
              <PostCard post={post} locale={locale} featured={featureFirst && i === 0} />
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="rounded-3xl bg-ink text-white px-8 py-10 md:px-12 md:py-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <h2 className="font-display text-3xl md:text-4xl leading-tight">
            {t("contact_h1")} <span className="text-pink">{t("contact_h2")}</span>
          </h2>
          <a
            href={`/request-a-project?lang=${locale}`}
            className="shrink-0 inline-flex items-center justify-center bg-pink text-white rounded-full px-8 py-4 text-base font-bold hover:bg-white hover:text-pink transition-colors"
          >
            {t("nav_request")}
          </a>
        </div>
      </section>
    </ArticleLayout>
  );
}

/** Lowercase, and drop Arabic diacritics and letter variants so "أدلة" also matches "ادلة". */
function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}
