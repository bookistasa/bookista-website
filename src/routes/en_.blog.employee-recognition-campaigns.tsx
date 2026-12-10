import { createFileRoute } from "@tanstack/react-router";
import {
  EmployeeRecognitionGuide,
  RECOGNITION_GUIDE_PUBLISHED,
} from "@/components/site/EmployeeRecognitionGuide";

const TITLE = "Employee Recognition Campaigns in Saudi Arabia | Bookista";
const DESCRIPTION =
  "Learn how to plan an employee recognition campaign in Saudi Arabia, from choosing whose work to celebrate to deciding when a film or live event makes sense.";
const URL = "https://bookista.sa/en/blog/employee-recognition-campaigns";
const AR_URL = "https://bookista.sa/ar/blog/employee-recognition-campaigns";

const ARTICLE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to plan an employee recognition campaign in Saudi Arabia",
  description: DESCRIPTION,
  inLanguage: "en-SA",
  datePublished: RECOGNITION_GUIDE_PUBLISHED,
  dateModified: RECOGNITION_GUIDE_PUBLISHED,
  mainEntityOfPage: URL,
  author: {
    "@type": "Organization",
    name: "Bookista",
    url: "https://bookista.sa/",
  },
  publisher: {
    "@type": "Organization",
    name: "Bookista",
    alternateName: "بوكيستا",
    url: "https://bookista.sa/",
  },
};

export const Route = createFileRoute("/en_/blog/employee-recognition-campaigns")({
  component: EnglishEmployeeRecognitionCampaignsPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { property: "og:locale", content: "en_SA" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hrefLang: "ar-SA", href: AR_URL },
      { rel: "alternate", hrefLang: "en-SA", href: URL },
      { rel: "alternate", hrefLang: "x-default", href: AR_URL },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ARTICLE_JSON_LD) }],
  }),
});

function EnglishEmployeeRecognitionCampaignsPage() {
  return <EmployeeRecognitionGuide locale="en" />;
}