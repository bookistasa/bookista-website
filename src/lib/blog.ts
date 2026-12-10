// Bookista Blog (مدونة بوكيستا): one list of every post, used by the blog home pages,
// the sitemap and the footer. Add new posts here.

export type BlogLang = "ar" | "en";

export const BLOG_HOME = { ar: "/ar/blog", en: "/en/blog" } as const;

export type BlogPost = {
  id: string;
  lang: BlogLang;
  path: string;
  title: string;
  excerpt: string;
  /** ISO date, YYYY-MM-DD */
  published: string;
  category: { ar: string; en: string };
  /** Path of the same post in the other language, if there is one */
  translationPath?: string;
};

const GUIDE = { ar: "دليل", en: "Guide" };

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "employee-recognition-campaigns",
    lang: "ar",
    path: "/ar/blog/employee-recognition-campaigns",
    title: "كيف تخطط لحملة تقدير الموظفين في شركتك؟",
    excerpt:
      "دليل لتخطيط حملات تقدير الموظفين في السعودية، من تحديد الإنجاز والفريق إلى اختيار الفيلم أو الفعالية وطريقة قياس الأثر.",
    published: "2026-11-25",
    category: GUIDE,
    translationPath: "/en/blog/employee-recognition-campaigns",
  },
  {
    id: "employee-recognition-campaigns",
    lang: "en",
    path: "/en/blog/employee-recognition-campaigns",
    title: "How to plan an employee recognition campaign in Saudi Arabia",
    excerpt:
      "From choosing whose work to celebrate to deciding when a film or live event makes sense, and how to measure the impact.",
    published: "2026-11-25",
    category: GUIDE,
    translationPath: "/ar/blog/employee-recognition-campaigns",
  },
  {
    id: "employee-appreciation-programs-films-live-events",
    lang: "en",
    path: "/en/blog/employee-appreciation-programs-films-live-events",
    title:
      "Employee appreciation programs built around films and live events: design guide and 12-week launch timeline",
    excerpt:
      "How long a film and live event appreciation program takes (10 to 14 weeks), how to design it, and how to keep it true to your culture.",
    published: "2026-11-25",
    category: GUIDE,
    translationPath: "/ar/blog/employee-appreciation-programs-films-live-events",
  },
  {
    id: "employee-appreciation-programs-films-live-events",
    lang: "ar",
    path: "/ar/blog/employee-appreciation-programs-films-live-events",
    title: "برامج تقدير الموظفين بالأفلام والفعاليات: دليل التصميم وخطة إطلاق في 12 أسبوع",
    excerpt:
      "كم ياخذ برنامج تقدير فيه فيلم وفعالية حضورية (من 10 إلى 14 أسبوع)، وكيف تصممونه، وكيف تخلونه يشبه ثقافة شركتكم.",
    published: "2026-11-25",
    category: GUIDE,
    translationPath: "/en/blog/employee-appreciation-programs-films-live-events",
  },
];

/** Posts shown on a blog home page: posts in that language first, then posts that only exist in the other language. */
export function postsForBlogHome(lang: BlogLang) {
  const own = BLOG_POSTS.filter((p) => p.lang === lang);
  const ownIds = new Set(own.map((p) => p.id));
  const otherOnly = BLOG_POSTS.filter((p) => p.lang !== lang && !ownIds.has(p.id));
  const byDate = (a: BlogPost, b: BlogPost) => b.published.localeCompare(a.published);
  return [...own.sort(byDate), ...otherOnly.sort(byDate)];
}

const AR_MONTHS = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
];
const EN_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function formatBlogDate(iso: string, lang: BlogLang) {
  const [y, m, d] = iso.split("-").map(Number);
  return lang === "ar" ? `${d} ${AR_MONTHS[m - 1]} ${y}` : `${EN_MONTHS[m - 1]} ${d}, ${y}`;
}

/** 301 redirect used by the old article addresses, keeping any query string. */
export function permanentRedirect(request: Request, to: string) {
  const { search } = new URL(request.url);
  return new Response(null, { status: 301, headers: { Location: `${to}${search}` } });
}
