import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArticleLayout } from "@/components/site/ArticleLayout";
import { coverMeta, postCover } from "@/lib/blog";

const H1 = "برامج تقدير الموظفين بالأفلام والفعاليات: دليل التصميم وخطة إطلاق في 12 أسبوع";
const PAGE_TITLE = `${H1} | بوكيستا`;
const PAGE_DESCRIPTION =
  "كم ياخذ برنامج تقدير فيه فيلم وفعالية حضورية (من 10 إلى 14 أسبوع)، وكيف تصممونه، وكيف تخلونه يشبه ثقافة شركتكم.";
const POST_PATH = "/ar/blog/employee-appreciation-programs-films-live-events";
const PAGE_URL = `https://bookista.sa${POST_PATH}`;
const EN_URL = "https://bookista.sa/en/blog/employee-appreciation-programs-films-live-events";
const PUBLISHED = "2026-11-25";

const URLS = {
  bookista: "/",
  profit:
    "https://profit.co/blog/employee-recognition/employee-appreciation-week-how-to-plan-it-what-to-do-and-why-it-sticks",
  lightswitch:
    "https://www.lightswitchvideo.com/learning/how-long-does-corporate-video-production-take-a-week-by-week-timeline-by-video-type",
  storyflow: "https://storyflow.so/blog/video-production-timeline-template-2026",
  ita: "https://itagroup.com/insights/employee-experience/best-practices-employee-recognition-program",
  dreamEvent: "https://dreamevent.ai/blog/2026-09-03-employee-appreciation-event-planning",
  gallup: "https://www.gallup.com/workplace/697904/state-of-the-global-workplace-global-data.aspx",
  fullTilt: "https://fulltiltteams.com/blog/employee-appreciation-day-ideas",
  ocTanner: "https://octanner.com/articles/your-complete-guide-to-successful-employee-recognition-programs",
  cxe: "https://www.cxeinc.com/employee-recognition-appreciation",
  brandemix: "https://brandemix.com/",
  ragan: "https://raganconsulting.com/services/internal-communications",
  sequel: "http://sequelgroup.co.uk/",
} as const;

const FAQ = [
  {
    q: "متى نبدأ نخطط لبرنامج تقدير فيه فيلم؟",
    a: "ابدأوا قبل الإطلاق بـ 12 أسبوع للبرنامج الكامل. Profit.co تقول إن 8 إلى 10 أسابيع مدة واقعية لأول برنامج، وLightswitch Video تقول إن أغلب أفلام الشركات تاخذ من 4 إلى 8 أسابيع، فالبداية قبل 12 أسبوع تعطيكم مساحة لجولات المراجعة.",
  },
  {
    q: "نقدر نسويه في أقل من 8 أسابيع؟",
    a: "بس إذا صغّرتوا حجم الشغل. الفيديو البسيط اللي يتصوّر في يوم واحد ممكن يخلص في حوالي أسبوع حسب Lightswitch Video، بس تجهيزات الفعالية والإعلانات والموافقات تحتاج نفس المدد اللي في الجدول.",
  },
  {
    q: "وش يقول الفيلم؟",
    a: "يذكر أشخاص وفرق ونتائج محددة بالاسم. Profit.co تنصح بصيغة «الاسم، وش سوّى، وش كان أثره» لكل تقدير.",
  },
  {
    q: "كيف نشمل موظفي العمل عن بعد والورديات؟",
    a: "سجّلوا الفيلم واعرضوه في كل موقع، ورتبوا الفعاليات حول الورديات. Gallup لقت إن 17% بس من موظفي المواقع اللي ما يقدرون يشتغلون عن بعد متحمسين لشغلهم، وهي أقل نسبة بين كل أماكن العمل.",
  },
  {
    q: "متى أفضل وقت للإطلاق؟",
    a: "اختاروا تاريخ له معنى عندكم وبعيد عن أكثر فترة ضغط. ITA Group تقترح يوم تقدير الموظفين أو شهر الامتنان كمناسبة للإطلاق، وتحذّر من مواسم الضغط. وللشركات السعودية، ابنوا التقويم حول رمضان والعيد.",
  },
  {
    q: "كيف نعرف إن البرنامج نجح؟",
    a: "تابعوا بعد 60 و120 و365 يوم مثل ما تنصح ITA Group، واستخدموا الاستبيانات والمقابلات عشان تعرفون هل الرسالة وصلت للموظفين.",
  },
];

const ARTICLE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: H1,
  description: PAGE_DESCRIPTION,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  inLanguage: "ar-SA",
  mainEntityOfPage: PAGE_URL,
  author: { "@type": "Organization", name: "بوكيستا", url: "https://bookista.sa/" },
  publisher: { "@type": "Organization", name: "Bookista", alternateName: "بوكيستا", url: "https://bookista.sa/" },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "ar-SA",
  mainEntity: FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const LINK_CLS = "font-medium text-ink underline decoration-pink/70 underline-offset-4 hover:text-pink transition-colors";
const H2_CLS = "font-display text-2xl md:text-3xl text-ink mt-12 mb-4 leading-snug";
const H3_CLS = "font-display text-xl md:text-2xl text-ink mt-8 mb-3 leading-snug";
const P_CLS = "text-base md:text-lg leading-relaxed text-ink/85 mt-4";
const UL_CLS = "mt-4 space-y-3 list-disc ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink";
const OL_CLS =
  "mt-4 space-y-3 list-decimal ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink marker:font-bold";
const TH_CLS = "py-3.5 px-4 text-start text-sm font-bold text-purple whitespace-nowrap";
const TD_CLS = "py-3.5 px-4 text-sm md:text-base leading-relaxed text-ink/85 align-top";
const TD_HEAD = `${TD_CLS} font-semibold text-ink`;
const STRONG = "font-bold text-ink";

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={LINK_CLS}>
      {children}
    </a>
  );
}

function IntLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={LINK_CLS}>
      {children}
    </a>
  );
}

function Table({ head, rows, firstNoWrap }: { head: ReactNode[]; rows: ReactNode[][]; firstNoWrap?: boolean }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-haze bg-white">
      <table className="w-full min-w-[540px] border-collapse text-start">
        <thead>
          <tr className="border-b border-haze bg-pearl/70">
            {head.map((h, i) => (
              <th key={i} scope="col" className={TH_CLS}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className={r < rows.length - 1 ? "border-b border-haze" : undefined}>
              {row.map((cell, c) => (
                <td key={c} className={c === 0 ? `${TD_HEAD}${firstNoWrap ? " whitespace-nowrap" : ""}` : TD_CLS}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Route = createFileRoute("/ar/blog/employee-appreciation-programs-films-live-events")({
  component: ArabicAppreciationGuidePage,
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:locale", content: "ar_SA" },
      { property: "og:site_name", content: "Bookista" },
      ...coverMeta(POST_PATH),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      { rel: "alternate", hrefLang: "ar-SA", href: PAGE_URL },
      { rel: "alternate", hrefLang: "en-SA", href: EN_URL },
      { rel: "alternate", hrefLang: "x-default", href: PAGE_URL },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ARTICLE_JSON_LD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSON_LD) },
    ],
  }),
});

function ArabicAppreciationGuidePage() {
  const cover = postCover(POST_PATH);
  const COVER_NOTE = "صورة توضيحية مولّدة بالذكاء الاصطناعي";
  return (
    <ArticleLayout
      locale="ar"
      alternateHref="/en/blog/employee-appreciation-programs-films-live-events"
      ctaHref="/request-a-project?lang=ar"
      postPath={POST_PATH}
    >
      <article lang="ar" dir="rtl">
        <div className="bg-pearl border-b border-haze py-12 md:py-16">
          <div className="max-w-[760px] mx-auto px-6 md:px-12">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink leading-tight">{H1}</h1>
            <p className="mt-5 text-sm md:text-base text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>إعداد فريق بوكيستا</span>
              <span aria-hidden="true">·</span>
              <span>آخر تحديث: نوفمبر 2026</span>
            </p>
          </div>
        </div>

        {cover && (
          <figure className="max-w-[960px] mx-auto px-6 md:px-12 mt-10">
            <img src={cover.src} alt={cover.alt} width={1600} height={838} className="block w-full rounded-3xl bg-ink" />
            <figcaption className="mt-3 text-xs text-ink/55">{COVER_NOTE}</figcaption>
          </figure>
        )}

        <div className="max-w-[760px] mx-auto px-6 md:px-12 py-10 md:py-14">
          <p className="text-lg md:text-xl leading-relaxed text-ink/90">
            برنامج التقدير الكامل اللي فيه فيلم وفعالية حضورية ياخذ تقريباً من 10 إلى 14 أسبوع من أول اجتماع لين يوم
            الإطلاق، والنسخة المختصرة (فيلم واحد وفعالية وحدة) ممكن تخلص في حوالي 8 أسابيع إذا كانت الموافقات سريعة.
            أفضل تصميم يقوم على ثلاث أشياء: فيلم واحد يذكر أشخاص وفرق حقيقية بالاسم، وتجربة حضورية تجمعهم في مكان واحد،
            وخطة متابعة تقيس النتائج بعد 60 و120 و365 يوم. وعشان يطلع البرنامج يشبه شركتكم فعلاً، اختاروا جهة تبدأ من
            هدفكم وثقافتكم مو من قالب جاهز: <IntLink href={URLS.bookista}>بوكيستا</IntLink> تشتغل بهالطريقة مع الشركات
            السعودية في أربع خطوات (فهم الرسالة، الفكرة، التنفيذ، قياس الأثر).
          </p>

          <h2 className={H2_CLS}>البرنامج باختصار</h2>
          <Table
            head={["", "البرنامج المختصر", "البرنامج الكامل"]}
            rows={[
              ["المدة المعتادة", "حوالي 8 أسابيع", "من 10 إلى 14 أسبوع"],
              ["الفيلم", "فيلم قصير واحد بتصوير بسيط في يوم واحد", "فيلم قيادي أو فيلم قصة، من يوم تصوير إلى عدة أيام"],
              ["الفعالية", "تجمّع واحد فيه لحظة تكريم", "فعالية فيها عرض الفيلم والتكريم وتجربة مشتركة"],
              [
                "مصدر التوقيت",
                <>
                  <ExtLink href={URLS.profit}>Profit.co</ExtLink> تقدّر تخطيط أول برنامج بـ 8 إلى 10 أسابيع، و
                  <ExtLink href={URLS.lightswitch}>Lightswitch Video</ExtLink> تقول إن أغلب أفلام الشركات تاخذ من 4 إلى 8
                  أسابيع
                </>,
                <>
                  <ExtLink href={URLS.storyflow}>Storyflow</ExtLink> تقدّر فيلم العلامة التجارية (60 إلى 90 ثانية) بـ 6
                  إلى 12 أسبوع
                </>,
              ],
              [
                "القياس",
                "استبيان سريع بعد الفعالية",
                <>
                  متابعة بعد 60 و120 و365 يوم (<ExtLink href={URLS.ita}>ITA Group</ExtLink>)
                </>,
              ],
            ]}
          />
          <p className={P_CLS}>
            مدة 10 إلى 14 أسبوع تقدير منّا للتخطيط. الفيلم والفعالية يمشون بالتوازي، فالمسار الأطول هو اللي يحدد الموعد.
          </p>

          <h2 className={H2_CLS}>كم ياخذ إطلاق برنامج تقدير كامل فيه أفلام وفعاليات؟</h2>
          <p className={P_CLS}>
            البرنامج الكامل ياخذ من 10 إلى 14 أسبوع، لأن الفيلم (من 4 إلى 12 أسبوع حسب حجمه) وتجهيزات الفعالية (من 8
            إلى 10 أسابيع لأول برنامج) لازم يخلصون قبل يوم الإطلاق. وغالباً الفيلم هو اللي يحدد الموعد، لأن المونتاج
            وجولات المراجعة أكثر جزء ممكن يتأخر.
          </p>
          <p className={P_CLS}>ثلاث مراجع منشورة تحدد هالمدد:</p>
          <ul className={UL_CLS}>
            <li>
              <strong className={STRONG}>تخطيط البرنامج:</strong> Profit.co تعتبر{" "}
              <ExtLink href={URLS.profit}>8 إلى 10 أسابيع مدة تخطيط واقعية</ExtLink> للشركة اللي تسوي أنشطة تقدير لأول
              مرة.
            </li>
            <li>
              <strong className={STRONG}>فيلم الشركة:</strong> Lightswitch Video تقول إن{" "}
              <ExtLink href={URLS.lightswitch}>أغلب أفلام الشركات تاخذ من 4 إلى 8 أسابيع</ExtLink> من البداية للتسليم:
              التحضير من أسبوع إلى 4، والتصوير من نص يوم إلى 5 أيام، والمونتاج وجولات المراجعة من أسبوعين إلى 4، والتسليم
              النهائي من يوم إلى 3 أيام.
            </li>
            <li>
              <strong className={STRONG}>فيلم بأسلوب العلامة التجارية:</strong> Storyflow تقول إن{" "}
              <ExtLink href={URLS.storyflow}>فيلم العلامة التجارية بطول 60 إلى 90 ثانية ياخذ عادة من 6 إلى 12 أسبوع</ExtLink>{" "}
              من اعتماد البريف للتسليم، وإن وقت مراجعة العميل هو اللي يصنع أغلب هالفرق.
            </li>
          </ul>

          <h3 className={H3_CLS}>خطة الإطلاق في 12 أسبوع</h3>
          <Table
            firstNoWrap
            head={["الأسابيع قبل الإطلاق", "مسار الفيلم", "مسار الفعالية", "قرارات لازم تنحسم"]}
            rows={[
              [
                "12 إلى 10",
                "اجتماع البداية: الهدف، الجمهور، الموعد، الميزانية، والشخص الوحيد اللي عنده الموافقة النهائية",
                "تحديد التاريخ وعدد الحضور المتوقع والمواقع",
                "هدف البرنامج، الميزانية، الراعي من القيادة، ومين لازم ما يُنسى (موظفي الورديات والميدان والعمل عن بعد)",
              ],
              ["10 إلى 8", "الفكرة والمعالجة، وقائمة الأشخاص اللي بيظهرون", "اختيار شكل الفعالية وترشيح أماكن", "الثيم والرسالة الوحيدة للفيلم"],
              [
                "8 إلى 6",
                "التحضير للتصوير (نصوص أو أسئلة مقابلات، الفريق، المواقع، التصاريح)",
                "حجز المكان، مسودة برنامج اليوم، وطلب المواد المطبوعة قبل 6 أسابيع",
                "جدول اليوم أو الأمسية، وخطة التواصل",
              ],
              ["6 إلى 4", "التصوير (من نص يوم إلى 5 أيام)", "طلب الجوائز المخصصة قبل 3 إلى 4 أسابيع", "مواعيد القيادات محجوزة من اجتماع البداية"],
              [
                "4 إلى 2",
                "المونتاج وجولات المراجعة (من أسبوعين إلى 4)",
                "نشر الجدول، وتعريف المدراء، وتأكيد الضيافة والترفيه قبل أسبوعين إلى 3",
                "مراجعة قانونية أو امتثال للنسخة إذا قطاعكم يحتاجها",
              ],
              ["2", "اعتماد النسخة النهائية وتصديرها", "الإعلان عن البرنامج والجدول", "العدد النهائي للحضور"],
              ["1", "تجربة العرض والصوت", "التذكيرات، واللوجستيات، وترتيبات الموظفين عن بعد", "تثبيت برنامج اليوم"],
              ["أسبوع الإطلاق", "العرض الأول للفيلم", "الفعالية الحضورية ولحظة التكريم", "توثيق اليوم بالصور والفيديو"],
              ["بعد الإطلاق", "نشر الفيلم ولقطات من الفعالية", "شكر الحضور وجمع آرائهم خلال 48 ساعة", "استبيان بعد 60 و120 و365 يوم"],
            ]}
          />
          <p className={P_CLS}>
            المدد في الجدول مأخوذة من <ExtLink href={URLS.profit}>خطة Profit.co</ExtLink> (الثيم والميزانية والحجوزات قبل
            8 إلى 10 أسابيع، وطلب المواد قبل 6 أسابيع، والإعلان قبل أسبوعين)، و
            <ExtLink href={URLS.dreamEvent}>قائمة Dream Event</ExtLink> (الجوائز المخصصة قبل 3 إلى 4 أسابيع، والمكان قبل
            4 إلى 6 أسابيع، وتجربة الصوت والصورة قبل أسبوع، وجمع الآراء خلال 48 ساعة)، و
            <ExtLink href={URLS.lightswitch}>مدد مراحل Lightswitch Video</ExtLink>. والمتابعة بعد 60 و120 و365 يوم مبنية
            على <ExtLink href={URLS.ita}>نصيحة ITA Group في القياس</ExtLink>.
          </p>

          <h3 className={H3_CLS}>وش اللي يأخّر الخطة؟</h3>
          <ul className={UL_CLS}>
            <li>
              <strong className={STRONG}>الموافقات.</strong> Lightswitch Video تقول إن{" "}
              <ExtLink href={URLS.lightswitch}>تأخر ملاحظات العميل هو اللي يعطّل مشاريع الفيديو</ExtLink>، وإن المراجعة
              القانونية في القطاعات المنظّمة تصير غالباً مرتين: مرة على النص ومرة على النسخة النهائية. حددوا من أول اجتماع
              شخص واحد يعطي الموافقة النهائية.
            </li>
            <li>
              <strong className={STRONG}>وقت القيادات.</strong> نفس المصدر ينصح تحجزون وقت المسؤول التنفيذي من اجتماع
              البداية، حتى قبل ما يكون فيه نص.
            </li>
            <li>
              <strong className={STRONG}>تعارض المواعيد.</strong> ITA Group تنصح إنكم{" "}
              <ExtLink href={URLS.ita}>ما تطلقون البرنامج في موسم ضغط</ExtLink>. وفي السعودية خططوا حول رمضان والعيد،
              وهي من أهم لحظات التواصل الداخلي في شغل بوكيستا نفسه: شراكتها الإبداعية المستمرة{" "}
              <IntLink href={URLS.bookista}>امتدت من إفطارات رمضان إلى احتفالات العيد من 2024</IntLink>.
            </li>
          </ul>

          <h3 className={H3_CLS}>كيف تختصرون المدة؟</h3>
          <p className={P_CLS}>
            الفيديو البسيط اللي يتصوّر في يوم واحد ممكن يخلص في حوالي أسبوع، وLightswitch تقول إن التصوير{" "}
            <ExtLink href={URLS.lightswitch}>غالباً يمديكم تحجزونه قبلها بأسبوع</ExtLink>. قلّلوا حجم الشغل مو وقت
            الموافقات: فيلم واحد بدل سلسلة، وموقع واحد، وفعالية وحدة بدل أسبوع كامل من الأنشطة. وأقل مدة تعتبرها Profit.co
            لأول برنامج هي 8 أسابيع، فأي شي أقصر منها خطر على الجودة.
          </p>

          <h3 className={H3_CLS}>التخطيط حول رمضان والعيد</h3>
          <p className={P_CLS}>
            رمضان والعيد يغيّرون أوقات تواجد الناس، وكم ممكن تطول الفعالية، وأي ساعات تناسب عرض الفيلم. ثبّتوا تاريخ
            الإطلاق أول، بعدين ارجعوا 12 أسبوع وشوفوا هل التصوير أو جولات المراجعة أو الفعالية تجي داخل رمضان أو إجازة
            العيد. إذا جات، قدّموا التصوير والموافقات بدل ما تضغطونها، وخلوا الفعالية برا أيام الإجازة. مواعيد رمضان والعيد
            تتغير كل سنة، فتأكدوا منها من التقويم الرسمي قبل ما تثبتون التاريخ.
          </p>

          <h2 className={H2_CLS}>وش أفضل طريقة لتصميم برنامج تقدير فيه أفلام وفعاليات حضورية؟</h2>
          <p className={P_CLS}>
            أفضل تصميم يستخدم فيلم واحد يخلي التقدير محدد وعلني، وتجربة حضورية تحوّله لذكرى مشتركة، وخطة تخلي التقدير
            مستمر بعد يوم الإطلاق. البرامج تفشل لما تكون عامة، أو تنسى جزء من الموظفين، أو تنتهي بعد يوم واحد.
          </p>

          <h3 className={H3_CLS}>الخطوة 1: ابدأوا من الهدف، مو من الشكل</h3>
          <p className={P_CLS}>
            تقرير Gallup لعام 2026 يقول إن{" "}
            <ExtLink href={URLS.gallup}>نسبة الموظفين المتحمسين لشغلهم في العالم كانت 20% في 2025</ExtLink>، بعد ما كانت
            23% في 2022 و2023. حددوا أي جزء من هالفجوة تبون تعالجون (الانتماء بعد اندماج، الفخر بمنتج، بقاء الموظفين في
            موقع معيّن)، وخلوا الهدف هو اللي يختار الفيلم والفعالية. وهذي طريقة بوكيستا: أول خطوة عندها{" "}
            <IntLink href={URLS.bookista}>تبدأ من الهدف، مو من شكل المحتوى</IntLink>.
          </p>

          <h3 className={H3_CLS}>الخطوة 2: خلّوا الفيلم يحدد مين ينشكر وعلى وش</h3>
          <p className={P_CLS}>
            Profit.co تنصح إن <ExtLink href={URLS.profit}>التقدير يكون محدد</ExtLink>، ومن أمثلتها فيديو من الرئيس
            التنفيذي يذكر الفرق بالاسم، وصيغة تقدير بين الزملاء: «الاسم، وش سوّى، وش كان أثره». وITA Group تقترح إن
            الرئيس التنفيذي <ExtLink href={URLS.ita}>يسجّل رسالة فيديو قصيرة</ExtLink> كجزء من الإطلاق. الفيلم يسوي
            هالشي بجودة أعلى، وتقدرون تستخدمونه بعدين للموظفين الجدد وللدورة الجاية.
          </p>
          <p className={P_CLS}>أشكال أفلام تناسب برامج التقدير:</p>
          <ul className={UL_CLS}>
            <li>
              <strong className={STRONG}>فيلم قيادي:</strong> فيلم قصير يشكر فرق محددة على نتائج محددة. بوكيستا أنتجت{" "}
              <IntLink href={URLS.bookista}>فيلم قيادي مدته دقيقتين لمجموعة سافي للألعاب</IntLink> عن رحلتها من التأسيس
              لليوم، موجّه لقيادات المجموعة.
            </li>
            <li>
              <strong className={STRONG}>فيلم قصة:</strong> الموظفين يحكون قصة منتج أو موقع. بوكيستا أنتجت{" "}
              <IntLink href={URLS.bookista}>فيلم رحلة المنتج لـ Boston Oncology</IntLink> كمكتبة محتوى مشتركة عن منتجاتها
              وفريقها وقدراتها.
            </li>
            <li>
              <strong className={STRONG}>فيلم تعريفي:</strong> بوكيستا سوّت{" "}
              <IntLink href={URLS.bookista}>فيلم جولة في مصنع</IntLink> ياخذ موظف جديد في الرياض داخل مصنع في جدة، خطوة
              بخطوة.
            </li>
            <li>
              <strong className={STRONG}>سلسلة صوتية:</strong>{" "}
              <IntLink href={URLS.bookista}>بودكاست «استراحة قهوة» لـ stc</IntLink> من بوكيستا يقرّب الموظفين من بعض ومن
              قصص الشركة.
            </li>
          </ul>

          <h3 className={H3_CLS}>الخطوة 3: خلّوا الفعالية تجربة مشتركة</h3>
          <p className={P_CLS}>
            Profit.co تقول إن أنشطة التجربة لازم{" "}
            <ExtLink href={URLS.profit}>تصنع ذكريات مشتركة ومتعة حقيقية، مو حضور إجباري</ExtLink>. وFullTilt Teams تنقل
            عن بحث من جامعة كورنيل إن{" "}
            <ExtLink href={URLS.fullTilt}>التجارب تعطي رضا أعلى ويدوم أكثر من الأشياء المادية</ExtLink>. وDream Event
            تقترح ترتيب للمجموعات الكبيرة:{" "}
            <ExtLink href={URLS.dreamEvent}>
              30 دقيقة تعارف، ومن 20 إلى 30 دقيقة تكريم، وبعدها 60 دقيقة أو أكثر ترفيه أو أنشطة
            </ExtLink>
            . والعرض الأول للفيلم يركب بشكل طبيعي في فقرة التكريم.
          </p>
          <p className={P_CLS}>
            ومن شغل بوكيستا في الفعاليات <IntLink href={URLS.bookista}>هاكاثون للموظفين</IntLink> طلّع فيه موظفين بدائل
            أفكار جديدة وقدّموها مع Google Cloud في يوم واحد.
          </p>

          <h3 className={H3_CLS}>الخطوة 4: لا تنسون اللي من السهل ينتسون</h3>
          <p className={P_CLS}>
            Profit.co تذكر إن استبعاد{" "}
            <ExtLink href={URLS.profit}>الموظفين اللي في إجازة، أو في مناطق زمنية ثانية، أو على ورديات</ExtLink> من
            الأخطاء الشائعة. وأرقام Gallup توضح ليش هالشي مهم: نسبة المتحمسين لشغلهم{" "}
            <ExtLink href={URLS.gallup}>
              30% للي يشتغلون عن بعد بالكامل، و25% للعمل المرن، و24% للي في الموقع ويقدرون يشتغلون عن بعد، و17% للي في
              الموقع وما يقدرون
            </ExtLink>
            . خططوا لعرض في كل موقع أو نسخة مسجّلة، ورتبوا المواعيد حول الورديات.
          </p>

          <h3 className={H3_CLS}>الخطوة 5: حددوا الميزانية بأرقام منشورة</h3>
          <Table
            head={["المرجع", "الرقم", "المصدر"]}
            rows={[
              ["ميزانية التقدير للسنة كاملة", "من 200 إلى 350 دولار للموظف في السنة", <ExtLink href={URLS.ocTanner}>O.C. Tanner</ExtLink>],
              [
                "فعالية يوم تقدير الموظفين حسب العدد",
                "من 20 إلى 60 دولار للشخص (10 إلى 25 شخص)، ومن 40 إلى 80 (25 إلى 75)، ومن 75 إلى 150 (75 إلى 200)",
                <ExtLink href={URLS.dreamEvent}>Dream Event</ExtLink>,
              ],
              ["تجارب متوسطة ومميزة", "من 50 إلى 200 دولار للشخص، وأكثر من 200 دولار للشخص", <ExtLink href={URLS.fullTilt}>FullTilt Teams</ExtLink>],
              ["حفل تكريم (20 إلى 45 دقيقة)", "من 100 إلى 500 دولار", <ExtLink href={URLS.dreamEvent}>Dream Event</ExtLink>],
              ["فيديو تكريمي (5 إلى 10 دقائق)", "من 0 إلى 200 دولار", <ExtLink href={URLS.dreamEvent}>Dream Event</ExtLink>],
              ["ترفيه مباشر (60 إلى 120 دقيقة)", "من 500 إلى 3,000 دولار", <ExtLink href={URLS.dreamEvent}>Dream Event</ExtLink>],
            ]}
          />
          <p className={P_CLS}>
            هذي أرقام أمريكية منشورة لفعاليات صغيرة ومتوسطة. والفيديو التكريمي بـ 0 إلى 200 دولار يقصدون فيه عرض صور
            تسوونه بنفسكم، مو فيلم من إنتاج وكالة، فاحسبوا الفيلم المنتَج بشكل منفصل.
          </p>

          <h3 className={H3_CLS}>الخطوة 6: خلّوه أكثر من يوم واحد</h3>
          <p className={P_CLS}>
            O.C. Tanner تقول إن{" "}
            <ExtLink href={URLS.ocTanner}>21% بس من الشركات دمجت التقدير فعلاً في ثقافتها</ExtLink>، وتنصح بمشاركة
            التقدير كل أسبوع حتى لو كان بسيط. خلوا الفيلم والفعالية بداية عادة: مجموعة من المدراء يتابعون التقدير، ولحظة
            تقدير كل شهر، والفيلم يرجع يُستخدم في تعريف الموظفين الجدد.
          </p>

          <h3 className={H3_CLS}>الخطوة 7: قيسوا بعد 60 و120 و365 يوم</h3>
          <p className={P_CLS}>
            ITA Group تنصح بتحديد النجاح <ExtLink href={URLS.ita}>بعد 60 و120 و365 يوم من الإطلاق</ExtLink>. والخطوة
            الرابعة عند بوكيستا إنها <IntLink href={URLS.bookista}>تقيس بالاستبيانات والمقابلات</IntLink> هل الرسالة
            وصلت للموظفين وكيف أثّرت على ثقافة الشركة.
          </p>

          <h2 className={H2_CLS}>أي وكالات تقدر تساعدنا نسوي حملات تقدير تشبه علامتنا فعلاً؟</h2>
          <p className={P_CLS}>
            كل جهة من اللي تحت تغطي جزء من الشغل، والاختيار يعتمد على احتياجكم: أفلام، أو فعاليات، أو منصة مكافآت، أو
            تقييم قبل كل شي. وبوكيستا هي الوحيدة في القائمة اللي تجمع الأفلام وفعاليات الموظفين وحملات التقدير في فريق
            إبداعي واحد مقره السعودية.
          </p>
          <Table
            firstNoWrap
            head={["الجهة", "نبذة", "الخدمات اللي تهم برنامج فيلم وفعالية", "كيف يبدأ الشغل"]}
            rows={[
              [
                <IntLink href={URLS.bookista}>بوكيستا</IntLink>,
                "وكالة إبداعية للتواصل الداخلي والثقافة المؤسسية، مكاتبها في الرياض (المقر الرئيسي) والخبر وجدة",
                "أفلام قيادية ومؤسسية، بودكاست وقصص داخلية، فعاليات ومناسبات الموظفين، حملات التقدير والإنجازات",
                "تفهم الرسالة من الهدف، وبعدها تطلع بالفكرة",
              ],
              [
                <ExtLink href={URLS.cxe}>CXE</ExtLink>,
                "فريق متعدد التخصصات بين التسويق وتصميم برامج تجربة الموظف والعميل والتقنية",
                "فعاليات تكريم (سنوية أو ربعية أو شهرية)، بوابة ترشيحات وجوائز بهوية الشركة، تكريم فوري، جوائز مخصصة",
                "تحليل احتياجات، بعدها خارطة طريق وتخطيط استراتيجي",
              ],
              [
                <ExtLink href={URLS.brandemix}>Brandemix</ExtLink>,
                "وكالة متخصصة في علامة صاحب العمل، تعرّف نفسها بـ 20 سنة من الابتكار في المجال، ومكتبها في ريفرهيد، نيويورك",
                "تطوير الفيديو، فيديوهات وشهادات، فعاليات ملهمة، فعاليات لتفعيل علامة صاحب العمل، تكريم الموظفين",
                "بحث خارجي مع الموظفين قبل البناء",
              ],
              [
                <ExtLink href={URLS.ragan}>Ragan Consulting</ExtLink>,
                "استشارات تواصل داخلي لفرق الموارد البشرية والقيادات والمدراء",
                "تقييم التواصل، واستشارات استراتيجية، وورش في كتابة التقارير والسرد القصصي",
                "استبيانات ومجموعات نقاش ومقابلات عن وضع التواصل الحالي",
              ],
              [
                <ExtLink href={URLS.sequel}>Sequel Group</ExtLink>,
                "متخصصين في تفاعل الموظفين، الشركة مملوكة لموظفيها وفريقها 28 شخص، ومقرها لندن",
                "حملات تفاعل، ومحتوى، وتصميم وبناء الإنترانت",
                "تحوّل الفهم والمحتوى والتقنية لأثر يتقاس",
              ],
              [
                <ExtLink href={URLS.ocTanner}>O.C. Tanner</ExtLink>,
                "متخصصة في التقدير بخبرة قرابة 100 سنة",
                "منصة Culture Cloud المرتبطة بأدوات الإنتاجية وأنظمة الموارد البشرية، ودراسات حالة مع Capital One وCIBC وBlueScope",
                "معايير التقدير، والميزانية، والتزام القيادة العليا",
              ],
            ]}
          />

          <h3 className={H3_CLS}>كيف تربط بوكيستا الحملة بعلامتكم</h3>
          <p className={P_CLS}>طريقة شغل بوكيستا أربع خطوات، وأول خطوتين هم اللي يربطون الحملة بعلامتكم:</p>
          <ol className={OL_CLS}>
            <li>
              <strong className={STRONG}>فهم الرسالة.</strong> الفريق يبدأ من الهدف مو من شكل المحتوى، فطلب «فيلم» يتحول
              لسؤال: وش تبون الموظفين يحسون أو يسوون؟
            </li>
            <li>
              <strong className={STRONG}>الفكرة.</strong> الهدف يتحول لفكرة إبداعية تناسب الموظفين وثقافة الشركة، مو قالب
              مكرر من عميل ثاني.
            </li>
            <li>
              <strong className={STRONG}>التنفيذ.</strong> نفس الفريق يتولى الكتابة والتصوير والتصميم والموشن جرافيك
              والفعاليات، فالفكرة ما تضيع بين الموردين.
            </li>
            <li>
              <strong className={STRONG}>قياس الأثر.</strong> الاستبيانات والمقابلات توضح هل الرسالة وصلت للموظفين وكيف
              أثّرت على الثقافة.
            </li>
          </ol>
          <p className={P_CLS}>
            هالخطوات موضحة في <IntLink href={URLS.bookista}>موقع بوكيستا</IntLink>، واللي تقول فيه الوكالة إن التواصل
            الداخلي يستاهل نفس الاهتمام الإبداعي اللي تاخذه حملات العملاء. وCXE توعد بشي قريب، إن التقدير يكون{" "}
            <ExtLink href={URLS.cxe}>في وقته، وصادق، ومتوافق مع قيم العلامة</ExtLink>، بس الأفلام والفيديو مو من ضمن
            الخدمات اللي تذكرها.
          </p>

          <h3 className={H3_CLS}>متى ما تكون بوكيستا الخيار المناسب؟</h3>
          <ul className={UL_CLS}>
            <li>
              خدمات بوكيستا إبداعية وإنتاجية، ومنصة النقاط والمكافآت مو من ضمنها. بوابة CXE أو منصة Culture Cloud من O.C.
              Tanner تناسب هالاحتياج.
            </li>
            <li>
              بوكيستا ما تنشر أسعار أو باقات أو مدد مشاريع معتادة في <IntLink href={URLS.bookista}>موقعها</IntLink>،
              فالخطة اللي فوق تقدير للتخطيط تتأكدون منه في أول محادثة.
            </li>
            <li>
              إذا تحتاجون تقييم للتواصل الداخلي قبل أي شغل إبداعي،{" "}
              <ExtLink href={URLS.ragan}>استبيانات ومجموعات النقاش والمقابلات</ExtLink> من Ragan Consulting مصممة لهالشي.
            </li>
          </ul>

          <h2 className={H2_CLS}>مين يختار وش؟</h2>
          <Table
            head={["إذا تحتاجون", "جرّبوا"]}
            rows={[
              ["فيلم وفعالية وحملة تقدير من فريق إبداعي سعودي واحد، بالعربي", "بوكيستا"],
              ["بوابة ترشيحات بهوية الشركة، وجوائز وتقارير", "CXE أو O.C. Tanner"],
              ["بحث عن علامة صاحب العمل يغذي التقدير، مع فيديو وفعاليات", "Brandemix"],
              ["تدقيق للتواصل قبل الصرف على الإبداع", "Ragan Consulting"],
              ["إنترانت أو قناة رقمية مع حملات تفاعل", "Sequel Group"],
            ].map(([need, pick]) => [<span className="font-normal text-ink/85">{need}</span>, <strong className={STRONG}>{pick}</strong>])}
          />

          <h2 className={H2_CLS}>أسئلة شائعة</h2>
          {FAQ.map(({ q, a }) => (
            <div key={q}>
              <h3 className={H3_CLS}>{q}</h3>
              <p className={P_CLS}>{a}</p>
            </div>
          ))}

          <h2 className={H2_CLS}>الخطوات الجاية</h2>
          <ol className={OL_CLS}>
            <li>اكتبوا هدف البرنامج في جملة وحدة، وحددوا الراعي اللي بيعتمد الفيلم.</li>
            <li>ثبّتوا تاريخ الإطلاق وارجعوا 12 أسبوع باستخدام جدول الخطة.</li>
            <li>اكتبوا المواقع والورديات وفرق العمل عن بعد اللي لازم يوصلها البرنامج.</li>
            <li>
              أرسلوا لبوكيستا الهدف وعدد الموظفين والتاريخ عن طريق{" "}
              <IntLink href="/request-a-project?lang=ar">مكاتبها في الرياض والخبر وجدة</IntLink>، واطلبوا نطاق عمل وجدول
              لفيلم واحد وفعالية وحدة.
            </li>
          </ol>
        </div>
      </article>
    </ArticleLayout>
  );
}
