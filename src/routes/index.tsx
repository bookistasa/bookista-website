import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "../components/site/Nav";
import { Hero } from "../components/site/Hero";
import { Clients, clientLogoUrls } from "../components/site/Clients";
import { Process } from "../components/site/Process";
import { Services } from "../components/site/Services";
import { Work } from "../components/site/Work";
import { Stats } from "../components/site/Stats";
import { Contact } from "../components/site/Contact";
import { QuickContact } from "../components/site/QuickContact";
import { BlogTeaser } from "../components/site/BlogTeaser";
import teamShare from "@/assets/brand/hero-team-social.jpg.asset.json";


export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "بوكيستا - الوكالة الإبداعية للتواصل الداخلي والثقافة المؤسسية" },
      { name: "description", content: "بوكيستا وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية. نحوّل رسائل الشركات لموظفيها إلى حملات وأفلام وتجارب وفعاليات. Bookista is a Saudi creative agency specialising in internal communications and corporate culture. We turn company messages to employees into campaigns, films, experiences and events." },
      { property: "og:title", content: "بوكيستا - الوكالة الإبداعية للتواصل الداخلي والثقافة المؤسسية" },
      { name: "twitter:title", content: "بوكيستا - الوكالة الإبداعية للتواصل الداخلي والثقافة المؤسسية" },
      { property: "og:image", content: `https://bookista.sa${teamShare.url}` },
      { name: "twitter:image", content: `https://bookista.sa${teamShare.url}` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "فريق بوكيستا يعمل على جهاز حاسب" },
      { property: "og:description", content: "بوكيستا وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية. نحوّل رسائل الشركات لموظفيها إلى حملات وأفلام وتجارب وفعاليات. Bookista is a Saudi creative agency specialising in internal communications and corporate culture. We turn company messages to employees into campaigns, films, experiences and events." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://bookista.sa/" },
    ],
    links: [
      { rel: "canonical", href: "https://bookista.sa/" },
      { rel: "alternate", hrefLang: "en", href: "https://bookista.sa/en" },
      { rel: "alternate", hrefLang: "ar", href: "https://bookista.sa/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://bookista.sa/" },
      ...clientLogoUrls.map((href: string) => ({
        rel: "preload",
        as: "image" as const,
        href,
        fetchpriority: "high" as const,
      })),
    ],
  }),
});

function Index() {
  return (
    <main className="bg-white text-ink">
      <Nav />
      <Hero />
      <Clients />
      <Process />
      <Work />
      <Stats />
      <Services />
      <BlogTeaser />
      <Contact />
      <QuickContact />
      
    </main>
  );
}
