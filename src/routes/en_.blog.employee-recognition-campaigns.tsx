import { createFileRoute } from "@tanstack/react-router";
import {
  EmployeeRecognitionGuide,
  RECOGNITION_GUIDE_PUBLISHED,
} from "@/components/site/EmployeeRecognitionGuide";
import { coverMeta } from "@/lib/blog";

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

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "inLanguage": "en-SA",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does an employee recognition campaign need a film and an event?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Either can work on its own. Choose a film when the story needs to travel across sites or schedules. Choose a gathering when bringing colleagues together is part of the experience. Use both when each has a clear role."
      }
    },
    {
      "@type": "Question",
      "name": "How do we recognize employees across different sites and shifts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ask site leads and managers who contributed before you finalize the campaign. Then plan how each group will take part, whether through screenings scheduled around shifts, local team gatherings, or a version employees can access on their own time."
      }
    },
    {
      "@type": "Question",
      "name": "How do we know if the campaign worked?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Agree on what success looks like at kickoff. If the goal is reach, check which sites and shifts took part. If the goal is meaningful recognition, ask the employees being recognized whether the campaign accurately reflected their contribution."
      }
    },
    {
      "@type": "Question",
      "name": "Who can help us plan an employee recognition campaign in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bookista is a Saudi creative agency specializing in internal communications and corporate culture. We work with teams to develop the campaign idea, write the message, and deliver the formats the campaign calls for, from leadership films to employee experiences."
      }
    }
  ]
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
      ...coverMeta("/en/blog/employee-recognition-campaigns"),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hrefLang: "ar-SA", href: AR_URL },
      { rel: "alternate", hrefLang: "en-SA", href: URL },
      { rel: "alternate", hrefLang: "x-default", href: AR_URL },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ARTICLE_JSON_LD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSON_LD) },
    ],
  }),
});

function EnglishEmployeeRecognitionCampaignsPage() {
  return <EmployeeRecognitionGuide locale="en" />;
}