import { createFileRoute } from "@tanstack/react-router";
import { BlogHome } from "@/components/site/BlogHome";
import { BLOG_POSTS } from "@/lib/blog";

const TITLE = "Bookista Blog | Internal Communications and Company Culture";
const DESCRIPTION = "The Bookista Blog: guides and ideas on internal communications and company culture in Saudi Arabia, from recognition campaigns to films and live events.";
const URL = "https://bookista.sa/en/blog";
const OTHER_URL = "https://bookista.sa/ar/blog";

const BLOG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Bookista Blog",
  description: DESCRIPTION,
  url: URL,
  inLanguage: "en-SA",
  publisher: { "@type": "Organization", name: "Bookista", alternateName: "بوكيستا", url: "https://bookista.sa/" },
  blogPost: BLOG_POSTS.filter((p) => p.lang === "en").map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.published,
    url: `https://bookista.sa${p.path}`,
  })),
};

export const Route = createFileRoute("/en_/blog/")({
  component: () => <BlogHome locale="en" />,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hrefLang: "ar-SA", href: OTHER_URL },
      { rel: "alternate", hrefLang: "en-SA", href: URL },
      { rel: "alternate", hrefLang: "x-default", href: OTHER_URL },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(BLOG_JSON_LD) }],
  }),
});
