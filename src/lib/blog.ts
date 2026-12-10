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
  /** Cover image (1600×838) under /public, and its alt text */
  image?: string;
  imageJpg?: string;
  imageAlt?: string;
  /** Short news stories (e.g. نشرة دوام) are written as data and shown by the blog's story page */
  story?: BlogStory;
};

export type BlogStory = {
  lead: string;
  sections: { heading?: string; paragraphs?: string[]; bullets?: string[] }[];
  source: { label: string; url: string };
  imageNote?: string;
};

const GUIDE = { ar: "دليل", en: "Guide" };
const DAWAM = { ar: "نشرة دوام", en: "Dawam" };

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "work-friends-productivity",
    lang: "ar",
    path: "/ar/blog/work-friends-productivity",
    title: "أصحابك في الدوام يخلونك تنتج أكثر وتغيب أقل",
    excerpt:
      "دراسة من كلية هاملتون: اللي عندهم أصحاب مقربين في الشغل أسعد بوظيفتهم وياخذون إجازات مرضية أقل.",
    published: "2026-12-10",
    category: DAWAM,
    translationPath: "/en/blog/work-friends-productivity",
    image: "/blog/work-friends-ar.webp",
    imageJpg: "/blog/work-friends-ar.jpg",
    imageAlt: "موظفين اثنين في مطبخ المكتب، واحد حاط يده على كتف صاحبه وهم يطالعون من الشباك",
    story: {
      lead: "إذا عندك صاحب قريب في الدوام، غالباً بتكون أسعد بوظيفتك، وبتاخذ إجازات مرضية أقل، وبيكون حماسك لشغلك وإنتاجيتك أعلى.",
      sections: [
        {
          heading: "وش قالت الدراسة؟",
          paragraphs: [
            "هذا اللي توصلت له دراسة أجرتها كيلا ويليامز، أستاذة علم النفس في كلية هاملتون الأمريكية، بالشراكة مع شركة Predictive Success.",
            "حسب الدراسة، الموظفين اللي عندهم أصحاب مقربين في الشغل:",
          ],
          bullets: ["أسعد بوظيفتهم.", "ياخذون إجازات مرضية أقل.", "أكثر حماس لشغلهم.", "إنتاجيتهم أعلى."],
        },
        {
          heading: "وين انتشر الخبر؟",
          paragraphs: [
            "ويليامز تكلمت عن نتائج دراستها، وكيف تنطبق على بيئات العمل اليوم، في برنامج Here & Now على إذاعة WBUR التابعة لشبكة NPR الأمريكية، يوم 3 ديسمبر 2026.",
            "وأبحاث Gallup بعد أكدت على أهمية الصداقات في مكان العمل.",
          ],
        },
      ],
      source: {
        label: "برنامج Here & Now على إذاعة WBUR (NPR)، 3 ديسمبر 2026",
        url: "https://www.wbur.org/hereandnow/2026/12/03/work-friends",
      },
      imageNote: "صورة توضيحية مولّدة بالذكاء الاصطناعي",
    },
  },
  {
    id: "work-friends-productivity",
    lang: "en",
    path: "/en/blog/work-friends-productivity",
    title: "Friends at work make you more productive and less absent",
    excerpt:
      "A Hamilton College study: people with close friends at work are happier in their jobs and take fewer sick days.",
    published: "2026-12-10",
    category: DAWAM,
    translationPath: "/ar/blog/work-friends-productivity",
    image: "/blog/work-friends-en.webp",
    imageJpg: "/blog/work-friends-en.jpg",
    imageAlt: "Two colleagues in an office kitchen, one with his arm around the other, looking out of the window",
    story: {
      lead: "If you have a close friend at work, you are likely to be happier in your job, take fewer sick days, and be more engaged and more productive.",
      sections: [
        {
          heading: "What the study found",
          paragraphs: [
            "That is the finding of a study by Keelah Williams, a psychology professor at Hamilton College in the US, carried out with Predictive Success Corporation.",
            "According to the study, employees with close friends at work:",
          ],
          bullets: ["Are happier with their jobs.", "Take fewer sick days.", "Are more engaged in their work.", "Are more productive."],
        },
        {
          heading: "Where it was discussed",
          paragraphs: [
            "Williams talked about her findings, and what they mean for today's workforce, on Here & Now from WBUR, Boston's NPR station, on December 3, 2026.",
            "Gallup research has also highlighted the importance of friendships at work.",
          ],
        },
      ],
      source: {
        label: "Here & Now, WBUR (NPR), December 3, 2026",
        url: "https://www.wbur.org/hereandnow/2026/12/03/work-friends",
      },
      imageNote: "Illustrative image generated with AI",
    },
  },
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

export function findStory(lang: BlogLang, slug: string) {
  return BLOG_POSTS.find((p) => p.lang === lang && p.story && p.path === `/${lang}/blog/${slug}`);
}
