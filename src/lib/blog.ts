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
  /** Topic tag, e.g. the نشرة دوام tag the post carried (دراسات، محلي…) */
  tag?: { ar: string; en: string };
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
  sources: { label: string; url: string }[];
  imageNote?: string;
};

const GUIDE = { ar: "دليل", en: "Guide" };
const DAWAM = { ar: "نشرة دوام", en: "Dawam" };

/** نشرة دوام topic tags, as on the posts, with their English names. */
export const DAWAM_TAGS = {
  local: { ar: "محلي", en: "Local" },
  global: { ar: "عالمي", en: "Global" },
  studies: { ar: "دراسات", en: "Studies" },
  ai: { ar: "ذكاء اصطناعي", en: "AI" },
  numbers: { ar: "أرقام", en: "Numbers" },
  quotes: { ar: "قالوا", en: "Quotes" },
  weird: { ar: "غريبة", en: "Weird" },
  health: { ar: "صحة", en: "Health" },
  growth: { ar: "تطوير", en: "Growth" },
} as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "work-friends-productivity",
    lang: "ar",
    path: "/ar/blog/work-friends-productivity",
    title: "أصحابك في الدوام يخلونك تنتج أكثر وتغيب أقل",
    excerpt:
      "دراسة من كلية هاملتون: اللي عندهم أصحاب مقربين في الشغل أسعد بوظيفتهم وياخذون إجازات مرضية أقل. وأرقام Gallup وKPMG تقول نفس الشي.",
    published: "2026-12-10",
    category: DAWAM,
    tag: DAWAM_TAGS.studies,
    translationPath: "/en/blog/work-friends-productivity",
    image: "/blog/work-friends.webp",
    imageJpg: "/blog/work-friends.jpg",
    imageAlt: "موظفين اثنين في مطبخ المكتب، واحد حاط يده على كتف صاحبه وهم يطالعون من الشباك",
    story: {
      lead: "إذا عندك صاحب قريب في الدوام، غالباً بتكون أسعد بوظيفتك، وبتاخذ إجازات مرضية أقل، وبيكون حماسك لشغلك وإنتاجيتك أعلى.",
      sections: [
        {
          heading: "اللي قالته الدراسة",
          paragraphs: [
            "هذا اللي توصلت له دراسة أجرتها كيلا ويليامز، أستاذة علم النفس في كلية هاملتون الأمريكية، بالشراكة مع شركة Predictive Success. وتكلمت ويليامز عن نتائجها في برنامج Here & Now على إذاعة WBUR التابعة لشبكة NPR، يوم 3 ديسمبر 2026.",
            "حسب الدراسة، الموظفين اللي عندهم أصحاب مقربين في الشغل:",
          ],
          bullets: ["أسعد بوظيفتهم.", "ياخذون إجازات مرضية أقل.", "أكثر حماس لشغلهم.", "إنتاجيتهم أعلى."],
        },
        {
          heading: "Gallup: الصديق المقرّب يفرق في أداء الفريق",
          paragraphs: [
            "Gallup تسأل الموظفين في استبياناتها: «هل عندك صديق مقرّب في الشغل؟»، ولقت إن 2 من كل 10 موظفين في أمريكا بس يجاوبون بنعم.",
            "وحسب Gallup، وجود صديق مقرّب في الشغل مرتبط بنتائج الشركة نفسها، مثل الربحية والسلامة وبقاء الموظفين. والموظفين اللي عندهم صديق مقرّب أكثر تفاعل مع العملاء والزملاء، وينجزون أكثر في وقت أقل، ويطرحون أفكار جديدة، ويستمتعون بشغلهم أكثر.",
            "والفرق يصنعه الصديق المقرّب تحديداً: Gallup لقت إن وجود «صديق مقرّب» هو اللي يفرّق بين الفرق عالية الأداء والفرق الأضعف، أما وجود «صديق» عادي فما يصنع نفس الفرق.",
            "ومن بعد الجائحة صار هالارتباط أقوى، خصوصاً مع رضا الموظف عن شغله، ونيّته إنه يترك الشركة، وإذا كان ينصح غيره يشتغل فيها.",
          ],
        },
        {
          heading: "موظفين يفضّلون راتب أقل مع أصحابهم",
          paragraphs: ["في استبيان KPMG لعام 2025 على 1,019 موظف بدوام كامل في أمريكا:"],
          bullets: [
            "87% قالوا إن الصداقات القريبة في الشغل مهمة لهم جداً.",
            "57% يفضّلون وظيفة راتبها أقل من السوق بـ 10% ومعهم أصحاب مقربين، على وظيفة راتبها أعلى من السوق بـ 10% بدونهم.",
            "45% يحسون بالعزلة في الشغل ولو أحياناً، وهي نسبة قريبة من ضعف نسبة 2024.",
            "87% قالوا إن ثقافة الشركة اللي تساعد على تكوين الصداقات مهمة عشان يبقون فيها.",
          ],
        },
        {
          paragraphs: [
            "وأكثر الأماكن اللي تبدأ فيها هالصداقات حسب KPMG: الأنشطة الاجتماعية (38%)، والمجموعات اللي يجمعها اهتمام مشترك (36%)، والورش والفعاليات اللي تنظمها الشركة (35%).",
          ],
        },
        {
          heading: "كيف تشجّع الشركات الصداقات في الشغل",
          paragraphs: ["Gallup تقترح على القيادات ثلاث خطوات:"],
          bullets: [
            "الصداقة تبدأ من القيادة: المدراء من الإدارة العليا لين قادة الفرق يشجعون الصداقات ويعطون الموظفين المساحة لها، حتى لو كانت خمس دقايق سوالف قبل اجتماع الفريق.",
            "مساحة للتفاعل: يتأكدون إن ضغط الشغل يترك وقت للعلاقات، وينظمون فعاليات اجتماعية، ويجمعون الموظفين في مهام مشتركة.",
            "تواصل مستمر: رسائل أسبوعية للفريق تشكر الناس وتحتفل بالإنجازات، وتواصل مفتوح بين الزملاء.",
          ],
        },
      ],
      sources: [
        { label: "برنامج \u2068Here & Now\u2069 على إذاعة \u2068WBUR (NPR)\u2069، 3 ديسمبر 2026", url: "https://www.wbur.org/hereandnow/2026/12/03/work-friends" },
        { label: "تقرير Gallup: \u2068The Increasing Importance of a Best Friend at Work\u2069، تحديث يناير 2024", url: "https://www.gallup.com/workplace/397058/increasing-importance-best-friend-work.aspx" },
        { label: "مقال Gallup: \u2068How a Best Friend at Work Changes Engagement\u2069", url: "https://www.gallup.com/education/260162/best-friend-work-changes-engagement-higher.aspx" },
        { label: "تقرير KPMG: \u2068Friends at Work 2.0\u2069، يوليو 2025", url: "https://kpmg.com/kpmg-us/content/dam/kpmg/corporate-communications/pdf/2025/KPMG%20Friends%20at%20Work%202.0%20Findings.pdf" },
      ],
      imageNote: "صورة توضيحية مولّدة بالذكاء الاصطناعي",
    },
  },
  {
    id: "work-friends-productivity",
    lang: "en",
    path: "/en/blog/work-friends-productivity",
    title: "Friends at work make you more productive and less absent",
    excerpt:
      "A Hamilton College study: people with close friends at work are happier in their jobs and take fewer sick days. Gallup and KPMG data point the same way.",
    published: "2026-12-10",
    category: DAWAM,
    tag: DAWAM_TAGS.studies,
    translationPath: "/ar/blog/work-friends-productivity",
    image: "/blog/work-friends.webp",
    imageJpg: "/blog/work-friends.jpg",
    imageAlt: "Two colleagues in an office kitchen, one with his arm around the other, looking out of the window",
    story: {
      lead: "If you have a close friend at work, you are likely to be happier in your job, take fewer sick days, and be more engaged and more productive.",
      sections: [
        {
          heading: "What the study found",
          paragraphs: [
            "That is the finding of a study by Keelah Williams, a psychology professor at Hamilton College in the US, carried out with Predictive Success Corporation. Williams discussed her findings on Here & Now from WBUR, Boston's NPR station, on December 3, 2026.",
            "According to the study, employees with close friends at work:",
          ],
          bullets: ["Are happier with their jobs.", "Take fewer sick days.", "Are more engaged in their work.", "Are more productive."],
        },
        {
          heading: "Gallup: a best friend changes how a team performs",
          paragraphs: [
            "Gallup asks employees in its surveys whether they have a best friend at work, and finds that only two in 10 US employees say they do.",
            "According to Gallup, having a best friend at work is linked to business results such as profitability, safety and retention. Employees with a best friend at work are more likely to engage customers and colleagues, get more done in less time, share new ideas and have fun at work.",
            "It is the best friend that matters: Gallup finds that having a best friend is what separates high- and low-performing workgroups, while simply having a friend is not.",
            "Since the pandemic, the link has grown stronger, especially with overall satisfaction, intent to leave and whether employees would recommend their workplace.",
          ],
        },
        {
          heading: "People would take lower pay to keep their work friends",
          paragraphs: ["In KPMG's 2025 survey of 1,019 full-time professionals in the US:"],
          bullets: [
            "87% said close work friendships are very important to them.",
            "57% would choose a role paying 10% below market with close work friends over one paying 10% above market without them.",
            "45% feel isolated and alone at work at least sometimes, nearly double the 2024 level.",
            "87% said cultures that make friendships possible are crucial to staying with a company.",
          ],
        },
        {
          paragraphs: [
            "According to KPMG, these friendships most often start in social activities (38%), groups built around shared interests (36%), and workshops and events organized by the company (35%).",
          ],
        },
        {
          heading: "How companies can encourage friendships at work",
          paragraphs: ["Gallup suggests three actions for leaders:"],
          bullets: [
            "Start with leaders: managers from the C-suite to team leads champion work friendships and give people room for them, even five minutes of conversation before a team meeting.",
            "Make room to interact: check that workloads leave time for relationships, plan social events, and pair people on shared tasks.",
            "Communicate often: weekly team messages that thank people and mark milestones, and open communication between colleagues.",
          ],
        },
      ],
      sources: [
        { label: "Here & Now, WBUR (NPR), December 3, 2026", url: "https://www.wbur.org/hereandnow/2026/12/03/work-friends" },
        { label: "Gallup: The Increasing Importance of a Best Friend at Work (updated January 2024)", url: "https://www.gallup.com/workplace/397058/increasing-importance-best-friend-work.aspx" },
        { label: "Gallup: How a Best Friend at Work Changes Engagement", url: "https://www.gallup.com/education/260162/best-friend-work-changes-engagement-higher.aspx" },
        { label: "KPMG: Friends at Work 2.0 (July 2025)", url: "https://kpmg.com/kpmg-us/content/dam/kpmg/corporate-communications/pdf/2025/KPMG%20Friends%20at%20Work%202.0%20Findings.pdf" },
      ],
      imageNote: "Illustrative image generated with AI",
    },
  },
  {
    id: "employee-recognition-campaigns",
    lang: "ar",
    path: "/ar/blog/employee-recognition-campaigns",
    image: "/blog/employee-recognition-campaigns.webp",
    imageJpg: "/blog/employee-recognition-campaigns.jpg",
    imageAlt: "أيادي موظفين يصفقون حول طاولة اجتماعات عليها درع تكريم زجاجي وشهادة شكر",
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
    image: "/blog/employee-recognition-campaigns.webp",
    imageJpg: "/blog/employee-recognition-campaigns.jpg",
    imageAlt: "Employees applauding around a meeting table with a glass award and a framed certificate",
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
    image: "/blog/employee-appreciation-programs.webp",
    imageJpg: "/blog/employee-appreciation-programs.jpg",
    imageAlt: "An employee awards night in a ballroom: a colleague receives an award on stage while others applaud at their tables",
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
    image: "/blog/employee-appreciation-programs.webp",
    imageJpg: "/blog/employee-appreciation-programs.jpg",
    imageAlt: "حفل تكريم موظفين في قاعة، موظف يستلم درع على المسرح والحضور يصفقون حول الطاولات",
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

/** Cover image (with its alt text) for the guide pages, and the meta tags that share it. */
export function postCover(path: string) {
  const p = BLOG_POSTS.find((x) => x.path === path);
  return p?.image ? { src: p.image, alt: p.imageAlt ?? "", jpg: p.imageJpg } : undefined;
}

export function coverMeta(path: string) {
  const c = postCover(path);
  if (!c?.jpg) return [];
  const url = `https://bookista.sa${c.jpg}`;
  return [
    { property: "og:image", content: url },
    { property: "og:image:width", content: "1600" },
    { property: "og:image:height", content: "838" },
    { property: "og:image:alt", content: c.alt },
    { name: "twitter:image", content: url },
  ];
}
