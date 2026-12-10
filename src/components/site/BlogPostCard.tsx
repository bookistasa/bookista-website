import { formatBlogDate, type BlogLang, type BlogPost } from "@/lib/blog";

const CARD_COPY = {
  ar: { read: "اقرأ المقال", otherLang: "بالإنجليزية" },
  en: { read: "Read the article", otherLang: "In Arabic" },
} as const;

export function PostCard({ post, locale, featured }: { post: BlogPost; locale: BlogLang; featured: boolean }) {
  const c = CARD_COPY[locale];
  const otherLang = post.lang !== locale;
  const textDir = post.lang === "ar" ? "rtl" : "ltr";

  return (
    <a
      href={post.path}
      className={`group flex h-full flex-col ${featured && post.image ? "md:flex-row" : ""} overflow-hidden rounded-3xl border border-haze bg-white transition-all hover:-translate-y-1 hover:border-pink/40 hover:shadow-[0_18px_50px_-24px_rgba(255,0,102,0.35)]`}
    >
      {post.image && (
        <img
          src={post.image}
          alt={post.imageAlt ?? ""}
          width={1600}
          height={838}
          loading="lazy"
          className={`block w-full h-auto bg-ink ${
            featured ? "md:w-1/2 md:shrink-0 md:self-center" : ""
          }`}
        />
      )}
      <div className="flex flex-1 flex-col p-7 md:p-9">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span className="rounded-full border border-pink/60 bg-pink/5 px-3 py-1 text-pink">
          {post.category[locale]}
        </span>
        {post.tag && (
          <span className="rounded-full bg-pink px-3 py-1 text-white">{post.tag[locale]}</span>
        )}
        {otherLang && (
          <span className="rounded-full border border-ink/20 px-3 py-1 text-ink/70">{c.otherLang}</span>
        )}
      </div>

      <h2
        dir={textDir}
        lang={post.lang}
        className={`mt-6 font-display text-ink leading-snug group-hover:text-pink transition-colors ${
          featured ? (post.image ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl max-w-3xl") : "text-2xl md:text-[1.7rem]"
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
      </div>
    </a>
  );
}

