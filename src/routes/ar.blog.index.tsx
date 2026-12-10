import { createFileRoute } from "@tanstack/react-router";
import { BlogHome } from "@/components/site/BlogHome";
import { BLOG_POSTS } from "@/lib/blog";

const TITLE = "مدونة بوكيستا | أفكار وأخبار تهم بيئة العمل";
const DESCRIPTION = "مدونة بوكيستا: أفكار وأخبار تهم بيئة العمل في السعودية، من أدلة التواصل الداخلي وتقدير الموظفين إلى أخبار الموظفين.";
const URL = "https://bookista.sa/ar/blog";
const OTHER_URL = "https://bookista.sa/en/blog";

const BLOG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "مدونة بوكيستا",
  description: DESCRIPTION,
  url: URL,
  inLanguage: "ar-SA",
  publisher: { "@type": "Organization", name: "Bookista", alternateName: "بوكيستا", url: "https://bookista.sa/" },
  blogPost: BLOG_POSTS.filter((p) => p.lang === "ar").map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.published,
    url: `https://bookista.sa${p.path}`,
  })),
};

export const Route = createFileRoute("/ar/blog/")({
  validateSearch: (s: Record<string, unknown>): { filter?: string } =>
    typeof s.filter === "string" ? { filter: s.filter } : {},
  component: function BlogIndex() {
    const { filter } = Route.useSearch();
    return <BlogHome locale="ar" filter={filter} />;
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:locale", content: "ar_SA" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hrefLang: "ar-SA", href: URL },
      { rel: "alternate", hrefLang: "en-SA", href: OTHER_URL },
      { rel: "alternate", hrefLang: "x-default", href: URL },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(BLOG_JSON_LD) }],
  }),
});
