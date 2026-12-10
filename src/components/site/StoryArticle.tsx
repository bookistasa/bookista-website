import { ArticleLayout } from "@/components/site/ArticleLayout";
import { formatBlogDate, isDawam, type BlogPost } from "@/lib/blog";

const COPY = {
  ar: { sourceLabel: "المصادر" },
  en: { sourceLabel: "Sources" },
} as const;

/** A short news story (e.g. from نشرة دوام): cover image, lead, a few sections and the source link. */
export function StoryArticle({ post }: { post: BlogPost }) {
  const story = post.story!;
  const l = post.lang;
  const c = COPY[l];
  const isAr = l === "ar";

  return (
    <ArticleLayout
      locale={l}
      alternateHref={post.translationPath ?? (isAr ? "/en/blog" : "/ar/blog")}
      ctaHref={`/request-a-project?lang=${l}`}
      postPath={post.path}
    >
      <article lang={l} dir={isAr ? "rtl" : "ltr"}>
        <div className="bg-pearl border-b border-haze pt-12 md:pt-16 pb-10">
          <div className="max-w-[760px] mx-auto px-6 md:px-12">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className={isDawam(post) ? "rounded-full border border-purple/60 bg-purple/5 px-3 py-1 text-purple" : "rounded-full border border-pink/60 bg-pink/5 px-3 py-1 text-pink"}>{post.category[l]}</span>
              {post.tag && <span className={isDawam(post) ? "rounded-full bg-purple px-3 py-1 text-white" : "rounded-full bg-pink px-3 py-1 text-white"}>{post.tag[l]}</span>}
            </div>
            <h1 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl text-ink leading-tight">{post.title}</h1>
            <p className="mt-5 text-sm md:text-base text-muted-foreground">
              <time dateTime={post.published}>{formatBlogDate(post.published, l)}</time>
            </p>
          </div>
        </div>

        {post.image && (
          <figure className="max-w-[960px] mx-auto px-6 md:px-12 mt-10">
            <img
              src={post.image}
              alt={post.imageAlt ?? ""}
              width={1600}
              height={838}
              className="block w-full rounded-3xl bg-ink"
            />
            {story.imageNote && (
              <figcaption className="mt-3 text-xs text-ink/55">{story.imageNote}</figcaption>
            )}
          </figure>
        )}

        <div className="max-w-[760px] mx-auto px-6 md:px-12 py-10 md:py-12">
          <p className="text-lg md:text-xl leading-relaxed text-ink/90">{story.lead}</p>

          {story.sections.map((sec, i) => (
            <section key={i}>
              {sec.heading && (
                <h2 className="font-display text-2xl md:text-3xl text-ink mt-12 mb-4 leading-snug">{sec.heading}</h2>
              )}
              {sec.paragraphs?.map((para, j) => (
                <p key={j} className="text-base md:text-lg leading-relaxed text-ink/85 mt-4">
                  {para}
                </p>
              ))}
              {sec.bullets && (
                <ul className="mt-4 space-y-2 list-disc ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink">
                  {sec.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <aside className="mt-12 rounded-3xl border border-haze bg-pearl px-7 py-6 md:px-8">
            <h2 className="text-sm font-medium text-ink/60">{c.sourceLabel}</h2>
            <ul className="mt-3 space-y-2">
              {story.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener"
                    className="text-base font-medium text-ink underline decoration-pink/70 underline-offset-4 hover:text-pink transition-colors"
                  >
                    {src.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>
    </ArticleLayout>
  );
}

/** Page <head> for a story: title, description, image, hreflang, Article/NewsArticle data. */
export function storyHead(post: BlogPost) {
  const url = `https://bookista.sa${post.path}`;
  const other = post.translationPath ? `https://bookista.sa${post.translationPath}` : undefined;
  const arUrl = post.lang === "ar" ? url : other;
  const enUrl = post.lang === "en" ? url : other;
  const title = `${post.title} | ${post.lang === "ar" ? "مدونة بوكيستا" : "Bookista Blog"}`;
  const image = post.imageJpg ? `https://bookista.sa${post.imageJpg}` : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    inLanguage: post.lang === "ar" ? "ar-SA" : "en-SA",
    datePublished: post.published,
    dateModified: post.published,
    mainEntityOfPage: url,
    ...(image ? { image: [image] } : {}),
    author: { "@type": "Organization", name: post.lang === "ar" ? "بوكيستا" : "Bookista", url: "https://bookista.sa/" },
    publisher: { "@type": "Organization", name: "Bookista", alternateName: "بوكيستا", url: "https://bookista.sa/" },
    ...(post.story ? { citation: post.story.sources.map((src) => src.url) } : {}),
  };
  return {
    meta: [
      { title },
      { name: "description", content: post.excerpt },
      { property: "og:title", content: post.title },
      { property: "og:description", content: post.excerpt },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:locale", content: post.lang === "ar" ? "ar_SA" : "en_US" },
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:width", content: "1600" },
            { property: "og:image:height", content: "838" },
            { property: "og:image:alt", content: post.imageAlt ?? post.title },
            { name: "twitter:image", content: image },
          ]
        : []),
      { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: post.title },
      { name: "twitter:description", content: post.excerpt },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(arUrl ? [{ rel: "alternate", hrefLang: "ar-SA", href: arUrl }] : []),
      ...(enUrl ? [{ rel: "alternate", hrefLang: "en-SA", href: enUrl }] : []),
      ...(arUrl ? [{ rel: "alternate", hrefLang: "x-default", href: arUrl }] : []),
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  };
}
