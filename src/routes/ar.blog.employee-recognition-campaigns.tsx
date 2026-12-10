import { createFileRoute } from "@tanstack/react-router";
import {
  EmployeeRecognitionGuide,
  RECOGNITION_GUIDE_PUBLISHED,
} from "@/components/site/EmployeeRecognitionGuide";
import { coverMeta } from "@/lib/blog";

const TITLE = "كيف تخطط لحملة تقدير الموظفين في السعودية؟ | بوكيستا";
const DESCRIPTION =
  "دليل من بوكيستا لتخطيط حملات تقدير الموظفين في السعودية، من تحديد الإنجاز والفريق إلى اختيار الفيلم أو الفعالية وطريقة قياس الأثر.";
const URL = "https://bookista.sa/ar/blog/employee-recognition-campaigns";
const EN_URL = "https://bookista.sa/en/blog/employee-recognition-campaigns";

const ARTICLE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "كيف تخطط لحملة تقدير الموظفين في شركتك؟",
  description: DESCRIPTION,
  inLanguage: "ar-SA",
  datePublished: RECOGNITION_GUIDE_PUBLISHED,
  dateModified: RECOGNITION_GUIDE_PUBLISHED,
  mainEntityOfPage: URL,
  author: {
    "@type": "Organization",
    name: "بوكيستا",
    url: "https://bookista.sa/",
  },
  publisher: {
    "@type": "Organization",
    name: "Bookista",
    alternateName: "بوكيستا",
    url: "https://bookista.sa/",
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "inLanguage": "ar-SA",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "هل حملة تقدير الموظفين تحتاج فيلم وفعالية؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ممكن تكتفون بواحد منهم. الفيلم يناسب قصة تبغون توصلونها لموظفين في مواقع أو مناوبات مختلفة. والفعالية تناسب لحظة يكون فيها اجتماع الزملاء جزء من التجربة. اختاروا الاثنين إذا كان لكل واحد دور واضح."
      }
    },
    {
      "@type": "Question",
      "name": "كيف نشمل الموظفين في المواقع والمناوبات المختلفة؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "اسألوا مسؤولي المواقع والمديرين عن الموظفين اللي ساهموا قبل اعتماد الحملة. بعدين خططوا لطريقة مشاركة كل مجموعة، سواء بعروض تناسب أوقات المناوبات، أو لقاءات في كل موقع، أو نسخة يقدر الموظف يشوفها في الوقت اللي يناسبه."
      }
    },
    {
      "@type": "Question",
      "name": "كيف نعرف إذا الحملة حققت هدفها؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "اتفقوا من البداية على وش تبغون تقيسون. إذا الهدف الوصول، شوفوا أي مواقع ومناوبات شاركت. وإذا الهدف إن الموظفين يحسون بتقدير جهودهم، اسألوهم إذا الحملة عبّرت عن مساهمتهم بالشكل اللي تستحقه."
      }
    },
    {
      "@type": "Question",
      "name": "مين يساعدنا في تنفيذ حملة تقدير للموظفين في السعودية؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "بوكيستا وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية. نشتغل مع فرقكم على فكرة الحملة وكتابة رسالتها، وننفّذ الصيغ اللي تخدمها، من الأفلام القيادية إلى تجارب الموظفين."
      }
    }
  ]
};

export const Route = createFileRoute("/ar/blog/employee-recognition-campaigns")({
  component: ArabicEmployeeRecognitionCampaignsPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { property: "og:locale", content: "ar_SA" },
      ...coverMeta("/ar/blog/employee-recognition-campaigns"),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hrefLang: "ar-SA", href: URL },
      { rel: "alternate", hrefLang: "en-SA", href: EN_URL },
      { rel: "alternate", hrefLang: "x-default", href: URL },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ARTICLE_JSON_LD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSON_LD) },
    ],
  }),
});

function ArabicEmployeeRecognitionCampaignsPage() {
  return <EmployeeRecognitionGuide locale="ar" />;
}