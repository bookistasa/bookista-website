import { Link } from "@tanstack/react-router";
import { ArticleLayout } from "@/components/site/ArticleLayout";
import { formatBlogDate, postsForBlogHome, type BlogLang, type BlogPost } from "@/lib/blog";
import { useT } from "@/lib/i18n";

const COPY = {
  ar: {
    kicker: "( المدونة )",
    titleA: "مدونة",
    titleB: "بوكيستا",
    sub: "أدلة وأفكار عن التواصل الداخلي وثقافة الشركات، من فريق بوكيستا.",
    read: "اقرأ المقال",
    otherLang: "بالإنجليزية",
    count: (n: number) => (n === 1 ? "مقال واحد" : n === 2 ? "مقالين" : `${n} مقالات`),
  },
  en: {
    kicker: "( Blog )",
    titleA: "Bookista",
    titleB: "Blog",
    sub: "Guides and ideas on internal communications and company culture, from the Bookista team.",
    read: "Read the article",
    otherLang: "In Arabic",
    count: (n: number) => (n === 1 ? "1 article" : `${n} articles`),
  },
} as const;

export function BlogHome({ locale }: { locale: BlogLang }) {
  const c = COPY[locale];
  const { t } = useT();
  const posts = postsForBlogHome(locale);
  const isAr = locale === "ar";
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
          <p className="mt-6 text-sm text-ink/60">{c.count(posts.length)}</p>
        </div>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 md:px-12 py-12 md:py-16">
        <ul className="grid md:grid-cols-2 gap-6 md:gap-8">
          {posts.map((post, i) => (
            <li key={post.path} className={featureFirst && i === 0 ? "md:col-span-2" : undefined}>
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

function PostCard({ post, locale, featured }: { post: BlogPost; locale: BlogLang; featured: boolean }) {
  const c = COPY[locale];
  const otherLang = post.lang !== locale;
  const textDir = post.lang === "ar" ? "rtl" : "ltr";

  return (
    <a
      href={post.path}
      className="group flex h-full flex-col rounded-3xl border border-haze bg-white p-7 md:p-9 transition-all hover:-translate-y-1 hover:border-pink/40 hover:shadow-[0_18px_50px_-24px_rgba(255,0,102,0.35)]"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span className="rounded-full border border-pink/60 bg-pink/5 px-3 py-1 text-pink">
          {post.category[locale]}
        </span>
        {otherLang && (
          <span className="rounded-full border border-ink/20 px-3 py-1 text-ink/70">{c.otherLang}</span>
        )}
      </div>

      <h2
        dir={textDir}
        lang={post.lang}
        className={`mt-6 font-display text-ink leading-snug group-hover:text-pink transition-colors ${
          featured ? "text-3xl md:text-4xl max-w-3xl" : "text-2xl md:text-[1.7rem]"
        } ${otherLang ? (post.lang === "en" ? "text-left" : "text-right") : ""}`}
      >
        {post.title}
      </h2>
      <p
        dir={textDir}
        lang={post.lang}
        className={`mt-4 text-base md:text-lg leading-relaxed text-ink/75 ${featured ? "max-w-3xl" : ""} ${
          otherLang ? (post.lang === "en" ? "text-left" : "text-right") : ""
        }`}
      >
        {post.excerpt}
      </p>

      <div className="mt-auto pt-8 flex items-center justify-between gap-4 text-sm">
        <time dateTime={post.published} className="text-ink/55">
          {formatBlogDate(post.published, locale)}
        </time>
        <span className="inline-flex items-center gap-2 font-medium text-ink group-hover:text-pink transition-colors">
          {c.read}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
            {locale === "ar" ? "←" : "→"}
          </span>
        </span>
      </div>
    </a>
  );
}
