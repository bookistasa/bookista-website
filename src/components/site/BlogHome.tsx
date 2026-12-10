import { useMemo, useState, type ReactNode } from "react";
import { ArticleLayout } from "@/components/site/ArticleLayout";
import { PostCard } from "@/components/site/BlogPostCard";
import { DAWAM_TAGS, postsForBlogHome, type BlogLang, type BlogPost } from "@/lib/blog";
import { useT } from "@/lib/i18n";

/** The نشرة دوام filter shows the Dawam logo (in the button's text colour) instead of its name. */
const DAWAM_NAMES = new Set(["نشرة دوام", "Dawam"]);

const COPY = {
  ar: {
    titleA: "مدونة",
    titleB: "بوكيستا",
    sub: "أفكار وأخبار تهم بيئة العمل.",
    read: "اقرأ المقال",
    otherLang: "بالإنجليزية",
    search: "ابحث في المدونة",
    all: "الكل",
    filterLabel: "التصنيف",
    tagLabel: "مواضيع نشرة دوام",
    empty: "ما لقينا مقالات تطابق بحثك.",
    clear: "امسح البحث",
  },
  en: {
    titleA: "Bookista",
    titleB: "Blog",
    sub: "Ideas and news about the workplace.",
    read: "Read the article",
    otherLang: "In Arabic",
    search: "Search the blog",
    all: "All",
    filterLabel: "Category",
    tagLabel: "Dawam topics",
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
  const tags = Object.values(DAWAM_TAGS).map((tg) => tg[locale]);
  const [query, setQuery] = useState("");
  // Several filters can be on at once.
  const [cats, setCats] = useState<string[]>([]);
  const [tagSel, setTagSel] = useState<string[]>([]);
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const clearFilters = () => {
    setCats([]);
    setTagSel([]);
  };
  const q = normalize(query);
  const posts = allPosts.filter(
    (p) =>
      matchesFilters(p, locale, cats, tagSel) &&
      (!q || normalize(`${p.title} ${p.excerpt} ${p.category[locale]} ${p.tag?.[locale] ?? ""}`).includes(q)),
  );
  const noFilter = cats.length === 0 && tagSel.length === 0;

  return (
    <ArticleLayout
      locale={locale}
      alternateHref={isAr ? "/en/blog" : "/ar/blog"}
      ctaHref={`/request-a-project?lang=${locale}`}
    >
      <section className="bg-pearl border-b border-haze py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-ink leading-[1.1]">
            {c.titleA} {c.titleB}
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
            <FilterChip active={noFilter} onClick={clearFilters} data-blog-filter="">
              {c.all}
            </FilterChip>
            {categories.map((cat) => (
              <FilterChip
                key={cat}
                active={cats.includes(cat)}
                onClick={() => setCats(toggle(cats, cat))}
                data-blog-filter={cat}
              >
                {DAWAM_NAMES.has(cat) ? <DawamLogo label={cat} /> : cat}
              </FilterChip>
            ))}
          </div>
        </div>
        <div role="group" aria-label={c.tagLabel} className="mt-4 flex flex-wrap items-center gap-2">
          {tags.map((tg) => {
            const on = tagSel.includes(tg);
            return (
              <button
                key={tg}
                type="button"
                aria-pressed={on}
                data-blog-tag={tg}
                onClick={() => setTagSel(toggle(tagSel, tg))}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  on ? "border-pink bg-pink text-white" : "border-pink/40 bg-white text-pink hover:border-pink"
                }`}
              >
                {tg}
              </button>
            );
          })}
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
                clearFilters();
              }}
              className="mt-4 text-sm font-medium text-pink underline underline-offset-4"
            >
              {c.clear}
            </button>
          </div>
        )}
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post) => (
            <li
              key={post.path}
              data-blog-post
              data-category={post.category[locale]}
              data-tag={post.tag?.[locale] ?? ""}
              data-text={`${post.title} ${post.excerpt} ${post.category[locale]} ${post.tag?.[locale] ?? ""}`}
            >
              <PostCard post={post} locale={locale} featured={false} />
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

/**
 * Filters combine like this: a نشرة دوام post shows when one of its tags is picked, or when
 * نشرة دوام is picked and no tag is; any other post shows when its category is picked.
 */
function matchesFilters(p: BlogPost, locale: BlogLang, cats: string[], tags: string[]) {
  if (cats.length === 0 && tags.length === 0) return true;
  const cat = p.category[locale];
  const tag = p.tag?.[locale];
  if (DAWAM_NAMES.has(cat) && tags.length > 0) return !!tag && tags.includes(tag);
  return cats.includes(cat) || (!!tag && tags.includes(tag));
}

function FilterChip({
  active,
  onClick,
  children,
  ...rest
}: { active: boolean; onClick: () => void; children: ReactNode; "data-blog-filter": string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      {...rest}
      className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
        active ? "border-ink bg-ink text-white" : "border-ink/20 bg-white text-ink hover:border-pink hover:text-pink"
      }`}
    >
      {children}
    </button>
  );
}

/** The Dawam logo drawn in the button's text colour. */
function DawamLogo({ label }: { label: string }) {
  const mask = "url(/blog/dawam-logo-black.png)";
  return (
    <>
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="block h-[22px] w-[46px] bg-current"
        style={{
          WebkitMaskImage: mask,
          maskImage: mask,
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
      />
    </>
  );
}
