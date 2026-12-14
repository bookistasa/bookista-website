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
  /** Optional ISO date-time: the post stays out of lists, the sitemap and related posts until then (its own page works) */
  publishAt?: string;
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
export const DAWAM_CATEGORY = DAWAM;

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

/**
 * نشرة دوام stories added by the automatic Dawam blog task: one JSON file per story in
 * src/content/dawam/ (both languages in one file). See scripts/dawam-blog/README.md.
 */
type DawamStoryFile = {
  id: string;
  /** YYYY-MM-DD, the day the post went out on Instagram */
  published: string;
  /** Optional ISO date-time with offset, e.g. 2026-12-16T13:00:00+03:00: hidden from lists until then */
  publishAt?: string;
  tag: keyof typeof DAWAM_TAGS;
  /** Cover file name under /public/blog without extension; defaults to the id */
  image?: string;
  ar: { title: string; excerpt: string; imageAlt: string; story: Omit<BlogStory, "imageNote"> };
  en: { title: string; excerpt: string; imageAlt: string; story: Omit<BlogStory, "imageNote"> };
};

function dawamStoriesFromFiles(): BlogPost[] {
  const files = import.meta.glob<DawamStoryFile>("../content/dawam/*.json", { eager: true, import: "default" });
  const out: BlogPost[] = [];
  for (const f of Object.values(files)) {
    const img = f.image ?? f.id;
    for (const lang of ["ar", "en"] as const) {
      const other = lang === "ar" ? "en" : "ar";
      const t = f[lang];
      out.push({
        id: f.id,
        lang,
        path: `/${lang}/blog/${f.id}`,
        title: t.title,
        excerpt: t.excerpt,
        published: f.published,
        publishAt: f.publishAt,
        category: DAWAM,
        tag: DAWAM_TAGS[f.tag],
        translationPath: `/${other}/blog/${f.id}`,
        image: `/blog/${img}.webp`,
        imageJpg: `/blog/${img}.jpg`,
        imageAlt: t.imageAlt,
        story: {
          ...t.story,
          imageNote: lang === "ar" ? "صورة توضيحية مولّدة بالذكاء الاصطناعي" : "Illustrative image generated with AI",
        },
      });
    }
  }
  return out;
}

export const BLOG_POSTS: BlogPost[] = [
  ...dawamStoriesFromFiles(),
  {
    id: "coffee-decaf-mood",
    lang: "ar",
    path: "/ar/blog/coffee-decaf-mood",
    title: "حتى القهوة بدون كافيين تخفف التوتر وتحسن المزاج",
    excerpt: "دراسة من مركز APC Microbiome Ireland: القهوة تغيّر بكتيريا الأمعاء، وهذا يأثر على المزاج والتوتر والتركيز.",
    published: "2026-12-07",
    category: DAWAM,
    tag: DAWAM_TAGS.health,
    translationPath: "/en/blog/coffee-decaf-mood",
    image: "/blog/coffee-decaf-mood.webp",
    imageJpg: "/blog/coffee-decaf-mood.jpg",
    imageAlt: "يد موظفة تمسك كوب قهوة ورقي جنب لابتوب ودفتر على مكتب خشب",
    story: {
      lead: "دراسة جديدة لقت إن شرب القهوة مرتبط بتوتر أقل ومزاج أفضل، والفايدة ما تجي من الكافيين بس: حتى اللي يشربون قهوة بدون كافيين حصلوها.",
      sections: [{ heading: "اللي قالته الدراسة", paragraphs: ["الدراسة من مركز APC Microbiome Ireland بقيادة الباحث جون كرايان، ونشرت خبرها الشرق الأوسط في 26 أبريل 2026.", "شارك فيها 62 شخص: 31 يشربون القهوة و31 ما يشربونها. واللي يشربونها يشربون من 3 إلى 5 أكواب في اليوم، وهي كمية تعتبرها الهيئة الأوروبية لسلامة الغذاء آمنة ومعتدلة.", "المشاركين سوّوا اختبارات نفسية وسجّلوا أكلهم وقهوتهم بالتفصيل، وبعدين وقفوا القهوة أسبوعين ورجعوا لها، وقارن الباحثين بكتيريا الأمعاء عندهم مع اللي ما يشربون قهوة."] }, { heading: "القهوة والأمعاء والمزاج", paragraphs: ["حسب الدراسة:"], bullets: ["اللي يشربون قهوة عندهم نسبة أعلى من نوعين من بكتيريا الأمعاء، ويقول الباحثين إنها تساعد في التخلص من البكتيريا الضارة وتنظيم الالتهاب.", "اللي يشربون قهوة، بكافيين أو بدونه، قالوا إنهم يحسون بتوتر واكتئاب واندفاع أقل.", "القهوة بالكافيين ارتبطت بقلق أقل وتركيز أعلى.", "القهوة بدون كافيين ارتبطت بتحسن في التعلّم والذاكرة."] }, { paragraphs: ["والباحثين يرجّحون إن الفايدة جاية من مركبات ثانية في القهوة غير الكافيين، مثل البوليفينولات ومضادات الأكسدة. ويقول كرايان إن القهوة «أكثر من مجرد كافيين»."] }, { heading: "حدود الدراسة", paragraphs: ["العينة صغيرة وما تمثل تنوّع الناس في العالم، والنتائج اعتمدت على اللي قاله المشاركين عن عاداتهم ومزاجهم، والدراسة ما ضبطت أشياء ثانية ممكن تأثر، مثل السكر والحليب."] }],
      sources: [{ label: "الشرق الأوسط، 26 أبريل 2026", url: "https://aawsat.com/node/5266708" }],
      imageNote: "صورة توضيحية مولّدة بالذكاء الاصطناعي",
    },
  },
  {
    id: "coffee-decaf-mood",
    lang: "en",
    path: "/en/blog/coffee-decaf-mood",
    title: "Even decaf coffee eases stress and lifts your mood",
    excerpt: "A study from APC Microbiome Ireland: coffee changes gut bacteria, which affects mood, stress and focus.",
    published: "2026-12-07",
    category: DAWAM,
    tag: DAWAM_TAGS.health,
    translationPath: "/ar/blog/coffee-decaf-mood",
    image: "/blog/coffee-decaf-mood.webp",
    imageJpg: "/blog/coffee-decaf-mood.jpg",
    imageAlt: "An employee's hand holding a paper coffee cup next to a laptop and notebook on a wooden desk",
    story: {
      lead: "A new study links drinking coffee to lower stress and a better mood, and the benefit is not only about caffeine: decaf drinkers saw it too.",
      sections: [{ heading: "What the study found", paragraphs: ["The study comes from APC Microbiome Ireland and was led by researcher John Cryan. Asharq Al-Awsat reported it on April 26, 2026.", "It involved 62 people: 31 coffee drinkers and 31 non-drinkers. The coffee drinkers had 3 to 5 cups a day, an amount the European Food Safety Authority considers safe and moderate.", "Participants took psychological tests and kept detailed logs of their food and coffee. They then stopped coffee for two weeks and went back to it, and the researchers compared their gut bacteria with those of non-drinkers."] }, { heading: "Coffee, the gut and mood", paragraphs: ["According to the study:"], bullets: ["Coffee drinkers had higher levels of two kinds of gut bacteria, which the researchers say help clear harmful bacteria and regulate inflammation.", "Coffee drinkers, with or without caffeine, reported less stress, depression and impulsivity.", "Caffeinated coffee was linked to lower anxiety and better concentration.", "Decaf was linked to better learning and memory."] }, { paragraphs: ["The researchers suggest the benefit comes from compounds other than caffeine, such as polyphenols and antioxidants. Cryan says coffee is \"more than just caffeine\"."] }, { heading: "The study's limits", paragraphs: ["The sample was small and may not reflect people worldwide, the results relied on what participants reported about their habits and mood, and the study did not control for other factors such as sugar and milk."] }],
      sources: [{ label: "Asharq Al-Awsat, April 26, 2026", url: "https://aawsat.com/node/5266708" }],
      imageNote: "Illustrative image generated with AI",
    },
  },
  {
    id: "tuesday-meetings",
    lang: "ar",
    path: "/ar/blog/tuesday-meetings",
    title: "الثلاثاء أكثر يوم في الأسبوع فيه اجتماعات",
    excerpt: "23% من اجتماعات الأسبوع تصير يوم الثلاثاء، ونص الاجتماعات تكون بين 9 و11 الصبح أو بين 1 و3 بعد الظهر.",
    published: "2026-12-08",
    category: DAWAM,
    tag: DAWAM_TAGS.studies,
    translationPath: "/en/blog/tuesday-meetings",
    image: "/blog/tuesday-meetings.webp",
    imageJpg: "/blog/tuesday-meetings.jpg",
    imageAlt: "موظف يعرض رسم بياني على شاشة في غرفة اجتماعات وزملاءه يتابعون",
    story: {
      lead: "إذا حسّيت إن يوم الثلاثاء كله اجتماعات، فالأرقام تقول نفس الشي: حسب Microsoft، الثلاثاء أكثر يوم في الأسبوع فيه اجتماعات.",
      sections: [{ heading: "اللي قاله التقرير", paragraphs: ["تقرير ⁨Work Trend Index⁩ من Microsoft (يونيو 2025) حلّل بيانات استخدام Microsoft 365 بدون أسماء، ومعه استبيان شمل 31,000 موظف بدوام كامل في 31 دولة."], bullets: ["23% من اجتماعات الأسبوع تصير يوم الثلاثاء، وتنزل لـ 16% يوم الجمعة.", "نص الاجتماعات تقريباً تكون بين 9 و11 الصبح، أو بين 1 و3 بعد الظهر.", "57% من الاجتماعات مكالمات سريعة بدون دعوة في التقويم، و1 من كل 10 اجتماعات ينحجز في آخر لحظة."] }, { heading: "يوم شغل ما يخلص", paragraphs: ["التقرير سمّى هالظاهرة «يوم العمل اللي ما يخلص»، ومن أرقامه:"], bullets: ["الموظف ينقطع شغله كل دقيقتين باجتماع أو إيميل أو إشعار.", "يوصله في المتوسط 117 إيميل و153 رسالة Teams في اليوم.", "40% من اللي يكونون أونلاين الساعة 6 الصبح يراجعون إيميلاتهم عشان يرتبون أولويات يومهم.", "الاجتماعات اللي تبدأ بعد 8 المسا زادت 16% عن السنة اللي قبلها.", "48% من الموظفين و52% من القادة يقولون إن شغلهم صار فوضوي ومشتت."] }],
      sources: [{ label: "Microsoft: ⁨Breaking down the infinite workday⁩، يونيو 2025", url: "https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday" }],
      imageNote: "صورة توضيحية مولّدة بالذكاء الاصطناعي",
    },
  },
  {
    id: "tuesday-meetings",
    lang: "en",
    path: "/en/blog/tuesday-meetings",
    title: "Tuesday is the busiest meeting day of the week",
    excerpt: "23% of the week's meetings happen on Tuesday, and half of all meetings fall between 9 and 11 am or 1 and 3 pm.",
    published: "2026-12-08",
    category: DAWAM,
    tag: DAWAM_TAGS.studies,
    translationPath: "/ar/blog/tuesday-meetings",
    image: "/blog/tuesday-meetings.webp",
    imageJpg: "/blog/tuesday-meetings.jpg",
    imageAlt: "An employee presenting a chart on a screen in a meeting room while colleagues follow",
    story: {
      lead: "If Tuesday feels like one long meeting, the numbers agree: according to Microsoft, Tuesday is the busiest meeting day of the week.",
      sections: [{ heading: "What the report found", paragraphs: ["Microsoft's Work Trend Index (June 2025) analyzed anonymized Microsoft 365 usage data, alongside a survey of 31,000 full-time workers in 31 countries."], bullets: ["23% of the week's meetings happen on Tuesday, dropping to 16% on Friday.", "About half of all meetings fall between 9 and 11 am or between 1 and 3 pm.", "57% of meetings are ad hoc calls without a calendar invite, and 1 in 10 meetings is booked at the last minute."] }, { heading: "The infinite workday", paragraphs: ["The report calls this \"the infinite workday\". Among its figures:"], bullets: ["Employees are interrupted every two minutes by a meeting, email or notification.", "The average worker receives 117 emails and 153 Teams messages a day.", "40% of people online at 6 am are reviewing email to set the day's priorities.", "Meetings starting after 8 pm are up 16% year over year.", "48% of employees and 52% of leaders say their work feels chaotic and fragmented."] }],
      sources: [{ label: "Microsoft: Breaking down the infinite workday, June 2025", url: "https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday" }],
      imageNote: "Illustrative image generated with AI",
    },
  },
  {
    id: "japan-window-tribe",
    lang: "ar",
    path: "/ar/blog/japan-window-tribe",
    title: "في اليابان، شركات تدفع لكبار السن عشان يجلسون جنب الشباك",
    excerpt: "في اليابان يسمونهم «قبيلة الشباك»، و49% من الموظفين الشباب في الشركات الكبيرة قالوا إن عندهم واحد منهم.",
    published: "2026-12-09",
    category: DAWAM,
    tag: DAWAM_TAGS.weird,
    translationPath: "/en/blog/japan-window-tribe",
    image: "/blog/japan-window-tribe.webp",
    imageJpg: "/blog/japan-window-tribe.jpg",
    imageAlt: "موظف كبير بالسن جالس على مكتب جنب شباك يطل على المدينة",
    story: {
      lead: "في اليابان فيه موظفين كبار بالسن تعطيهم شركاتهم مكتب جنب الشباك وشغل قليل أو بدون شغل، ويسمونهم «مادوغيوازوكو»، يعني «قبيلة الشباك».",
      sections: [{ heading: "قبيلة الشباك", paragraphs: ["حسب Fortune (فبراير 2026)، أغلبهم رجال في أواخر الخمسينات والستينات، ويومهم إيميلات قليلة وترتيب أوراق.", "كثير منهم توظفوا بنظام التوظيف مدى الحياة والراتب حسب الأقدمية، والشركات تفضّل تحطهم على جنب بدل ما تفصلهم. وفيه قانون معدّل لدعم توظيف كبار السن، ودعم حكومي يشجع الشركات توظفهم لين عمر 70."] }, { heading: "رأي الموظفين الشباب", paragraphs: ["في استبيان لشركة الاستشارات Shikigaku على 300 موظف أعمارهم من 20 إلى 39 في شركات يابانية كبيرة:"], bullets: ["49.2% قالوا إن عندهم في الشركة «واحد كبير ما يشتغل».", "9 من كل 10 قالوا إن وجوده يأثر سلبياً على بيئة العمل.", "ومن هؤلاء، 59.7% قالوا إنه يأثر على المعنويات، و49% قالوا إنه يزيد ضغط الشغل، و35.3% قالوا إنه يزيد تكاليف الرواتب."] }, { heading: "اليابانيين يحبون يكملون شغل", paragraphs: ["واللي يدافعون عن هالنظام يقولون إنه يعطي الموظفين أمان نفسي، ويحافظ على خبرتهم عشان يعلّمون غيرهم."], bullets: ["في 2022، أكثر من ربع اليابانيين اللي أعمارهم 65 وفوق كانوا لسه يشتغلون، مقابل أقل من 1 من كل 5 في أمريكا، وتقريباً 1 من كل 10 في بريطانيا.", "حوالي 80% من الموظفين اليابانيين يبون يكملون شغل بعد التقاعد، وحوالي 70% يفضّلون يبقون في نفس شركتهم."] }],
      sources: [{ label: "Fortune، 27 فبراير 2026", url: "https://fortune.com/2026/02/27/japan-old-workers-paid-to-do-nothing-madogiwazoku-ai-efficiency-layoffs/" }],
      imageNote: "صورة توضيحية مولّدة بالذكاء الاصطناعي",
    },
  },
  {
    id: "japan-window-tribe",
    lang: "en",
    path: "/en/blog/japan-window-tribe",
    title: "In Japan, companies pay older staff to sit by the window",
    excerpt: "In Japan they are called the \"window tribe\", and 49% of young employees at large companies say they have one.",
    published: "2026-12-09",
    category: DAWAM,
    tag: DAWAM_TAGS.weird,
    translationPath: "/ar/blog/japan-window-tribe",
    image: "/blog/japan-window-tribe.webp",
    imageJpg: "/blog/japan-window-tribe.jpg",
    imageAlt: "An older employee sitting at a desk by a window overlooking the city",
    story: {
      lead: "In Japan, some older employees are given a desk by the window and little or no work. They are called madogiwazoku, the \"window tribe\".",
      sections: [{ heading: "The window tribe", paragraphs: ["According to Fortune (February 2026), most are men in their late 50s and 60s whose days involve occasional emails and sorting paperwork.", "Many were hired under lifetime employment with seniority-based pay, and companies move them aside rather than push them out. A revised law supports older people's employment, and government subsidies encourage companies to employ them until 70."] }, { heading: "What young employees think", paragraphs: ["In a survey by consulting firm Shikigaku of 300 workers aged 20 to 39 at large Japanese companies:"], bullets: ["49.2% said their company has an \"old guy who doesn't work\".", "Nine in 10 said this person has a negative effect on the workplace.", "Of those, 59.7% cited morale, 49% a heavier workload and 35.3% labor costs."] }, { heading: "Japanese workers want to keep working", paragraphs: ["Supporters say the system gives employees psychological safety and keeps their experience in the company for mentoring."], bullets: ["In 2022, over a quarter of Japanese people aged 65 and older were still working, versus under one in five in the US and about one in 10 in the UK.", "Roughly 80% of Japanese workers want to keep working after retirement, and around 70% prefer to stay with their current employer."] }],
      sources: [{ label: "Fortune, February 27, 2026", url: "https://fortune.com/2026/02/27/japan-old-workers-paid-to-do-nothing-madogiwazoku-ai-efficiency-layoffs/" }],
      imageNote: "Illustrative image generated with AI",
    },
  },
  {
    id: "salam-min-trend",
    lang: "ar",
    path: "/ar/blog/salam-min-trend",
    title: "195 جهة دخلت ترند «سلام من» في أقل من أسبوع",
    excerpt: "جهات حكومية وخاصة وغير ربحية، والأكثر مشاهدة حساب البنوك السعودية بـ 591 ألف مشاهدة.",
    published: "2026-12-09",
    category: DAWAM,
    tag: DAWAM_TAGS.local,
    translationPath: "/en/blog/salam-min-trend",
    image: "/blog/salam-min-trend.webp",
    imageJpg: "/blog/salam-min-trend.jpg",
    imageAlt: "ثلاث جوالات على طاولة خشب، كل واحد عليه خلفية بنقشة سعودية: دلال قهوة، وصقور، ونخيل",
    story: {
      lead: "في أقل من أسبوع، دخلت 195 جهة سعودية حكومية وخاصة وغير ربحية ترند «سلام من» على منصة X.",
      sections: [{ heading: "فكرة الترند", paragraphs: ["الترند عبارة عن خلفيات جوال، كل جهة ترسم فيها رموزها بنقشة متكررة تبدأ بعبارة «سلام من»، بأشكال هندسية مستوحاة من الفنون الشعبية مثل السدو، وبألوان هوية كل جهة.", "بدأه مصممين يوم 28 نوفمبر 2026، وكانت هيئة تطوير منطقة حائل أول جهة حكومية تشارك يوم 29 نوفمبر، وبعدها جات موجة ثانية أكبر يوم 2 ديسمبر."] }, { heading: "الأرقام", paragraphs: ["حسب حصر منصة أدس بلس للحسابات الرسمية لين 3 ديسمبر:"], bullets: ["80 جهة حكومية أو مملوكة للدولة.", "90 جهة خاصة.", "25 جهة غير ربحية."] }, { paragraphs: ["و149 جهة رسمت منتجها أو خدمتها، و16 جمعت بين منتجها والمعالم، و30 رسمت المعالم والتراث بس."] }, { heading: "الأكثر مشاهدة", bullets: ["حساب البنوك السعودية: 591 ألف مشاهدة.", "برنامج تنمية القدرات البشرية: 258 ألف.", "مؤسسة الملك خالد: 213 ألف.", "الشركة السعودية للصناعات العسكرية: 198 ألف.", "استدامة الرياض: 194 ألف."] }, { heading: "تصاميم لفتت الانتباه", paragraphs: ["توال رسمت حرف T من شعارها، والمراعي رسمت شاحنات التوزيع، وبرنامج تنمية القدرات البشرية رسم رواد فضاء، والمركز الوطني لتنمية الحياة الفطرية رسم المها العربي، وهيئة تنظيم الكهرباء رسمت فنيينها في الميدان."] }],
      sources: [{ label: "الوئام، 6 ديسمبر 2026", url: "https://www.alweeam.com.sa/1303859/2026/salam-min-trend-saudi-entities-wallpapers-december-2026" }],
      imageNote: "صورة توضيحية مولّدة بالذكاء الاصطناعي",
    },
  },
  {
    id: "salam-min-trend",
    lang: "en",
    path: "/en/blog/salam-min-trend",
    title: "195 Saudi organizations joined the «Salam Min» trend in under a week",
    excerpt: "Government, private and non-profit organizations took part, and Saudi Banks' account was the most viewed with 591,000 views.",
    published: "2026-12-09",
    category: DAWAM,
    tag: DAWAM_TAGS.local,
    translationPath: "/ar/blog/salam-min-trend",
    image: "/blog/salam-min-trend.webp",
    imageJpg: "/blog/salam-min-trend.jpg",
    imageAlt: "Three phones on a wooden table, each with a Saudi-pattern wallpaper: coffee pots, falcons and palm trees",
    story: {
      lead: "In under a week, 195 Saudi government, private and non-profit organizations joined the «Salam Min» (\"Greetings from\") trend on X.",
      sections: [{ heading: "The idea", paragraphs: ["The trend is a set of phone wallpapers. Each organization draws its own symbols in a repeated pattern that starts with the words «سلام من» (\"greetings from\"), using geometric shapes inspired by folk arts such as Sadu weaving, in its brand colours.", "Designers started it on November 28, 2026. Hail Development Authority was the first government body to join, on November 29, and a larger second wave followed on December 2."] }, { heading: "The numbers", paragraphs: ["According to a count of official accounts by Adss Plus, as of December 3:"], bullets: ["80 government or state-owned organizations.", "90 private companies.", "25 non-profits."] }, { paragraphs: ["149 organizations drew their product or service, 16 combined their product with landmarks, and 30 drew only landmarks and heritage."] }, { heading: "Most viewed", bullets: ["Saudi Banks: 591,000 views.", "Human Capability Development Program: 258,000.", "King Khalid Foundation: 213,000.", "Saudi Arabian Military Industries: 198,000.", "Riyadh Sustainability: 194,000."] }, { heading: "Designs that stood out", paragraphs: ["Tawal drew the letter T from its logo, Almarai drew its distribution trucks, the Human Capability Development Program drew astronauts, the National Center for Wildlife Development drew the Arabian oryx, and the Electricity Regulatory Authority drew its field technicians."] }],
      sources: [{ label: "Al-Weeam, December 6, 2026", url: "https://www.alweeam.com.sa/1303859/2026/salam-min-trend-saudi-entities-wallpapers-december-2026" }],
      imageNote: "Illustrative image generated with AI",
    },
  },
  {
    id: "work-friends-productivity",
    lang: "ar",
    path: "/ar/blog/work-friends-productivity",
    title: "أصحابك في الدوام يخلونك تنتج أكثر وتغيب أقل",
    excerpt:
      "دراسة من كلية هاملتون: اللي عندهم أصحاب مقربين في الشغل أسعد بوظيفتهم وياخذون إجازات مرضية أقل. وأرقام Gallup وKPMG تقول نفس الشي.",
    published: "2026-12-07",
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
    published: "2026-12-07",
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

/** True once a post's publishAt time has passed (or it has none). */
export function isLive(p: BlogPost, now = Date.now()) {
  return !p.publishAt || Date.parse(p.publishAt) <= now;
}

/** Every post that is live now. Use this for lists, the sitemap and related posts. */
export function livePosts() {
  return BLOG_POSTS.filter((p) => isLive(p));
}

/** Posts shown on a blog home page: posts in that language first, then posts that only exist in the other language. */
export function postsForBlogHome(lang: BlogLang) {
  const all = livePosts();
  const own = all.filter((p) => p.lang === lang);
  const ownIds = new Set(own.map((p) => p.id));
  const otherOnly = all.filter((p) => p.lang !== lang && !ownIds.has(p.id));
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

export const isDawam = (p: BlogPost) => p.category.en === DAWAM.en;
