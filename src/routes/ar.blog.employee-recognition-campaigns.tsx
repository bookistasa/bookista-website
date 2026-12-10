import { createFileRoute } from "@tanstack/react-router";
import {
  EmployeeRecognitionGuide,
  RECOGNITION_GUIDE_PUBLISHED,
} from "@/components/site/EmployeeRecognitionGuide";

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
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hrefLang: "ar-SA", href: URL },
      { rel: "alternate", hrefLang: "en-SA", href: EN_URL },
      { rel: "alternate", hrefLang: "x-default", href: URL },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ARTICLE_JSON_LD) }],
  }),
});

function ArabicEmployeeRecognitionCampaignsPage() {
  return <EmployeeRecognitionGuide locale="ar" />;
}