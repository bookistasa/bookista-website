import { Link } from "@tanstack/react-router";
import { PostCard } from "@/components/site/BlogPostCard";
import { postsForBlogHome } from "@/lib/blog";
import { useT, type Lang } from "@/lib/i18n";

const COPY = {
  ar: { kicker: "( من المدونة )", title: "أدلة وأفكار للتواصل الداخلي", all: "كل المقالات" },
  en: { kicker: "( From the blog )", title: "Guides and ideas for internal communications", all: "All articles" },
} as const;

/** Home page section with the newest blog posts. */
export function BlogTeaser({ locale }: { locale?: Lang }) {
  const { lang } = useT();
  const l = locale ?? lang;
  const c = COPY[l];
  const posts = postsForBlogHome(l).slice(0, 3);
  if (posts.length === 0) return null;
  const blogHref = l === "en" ? "/en/blog" : "/ar/blog";

  return (
    <section id="blog" className="bg-white text-ink py-16 md:py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm md:text-base text-pink font-medium">{c.kicker}</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">{c.title}</h2>
          </div>
          <Link
            to={blogHref}
            className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3 text-sm font-medium hover:bg-ink hover:text-white transition-colors"
          >
            {c.all}
            <span aria-hidden="true">{l === "en" ? "→" : "←"}</span>
          </Link>
        </div>
        <ul className={`mt-10 grid gap-6 md:gap-8 ${posts.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {posts.map((p) => (
            <li key={p.path}>
              <PostCard post={p} locale={l} featured={false} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
