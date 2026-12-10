import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/brand/logo-color.svg.asset.json";
import { useT } from "@/lib/i18n";
import { BlogTeaser } from "@/components/site/BlogTeaser";

const EN_TITLE = "Bookista | Saudi Creative Agency for Internal Communications and Corporate Culture";
const EN_DESCRIPTION =
  "Bookista is a Saudi creative agency for internal communications and corporate culture. We turn company messages into employee campaigns, films, events and podcasts, from offices in Riyadh, Khobar and Jeddah.";

const EN_ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Bookista",
  alternateName: "بوكيستا",
  url: "https://bookista.sa/",
  description:
    "Bookista is a Saudi creative agency for internal communications and corporate culture. It turns company messages to employees into campaigns, films, events and podcasts.",
  email: "info@bookista.sa",
  telephone: "+966501838766",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riyadh",
    addressCountry: "SA",
  },
};

const services = [
  "Internal creative campaigns",
  "Culture-building initiatives",
  "Leadership and corporate films",
  "New-employee experiences",
  "Employee events and occasions",
  "Podcasts and internal stories",
  "Recognition and achievement campaigns",
  "Communication during change",
];

const metrics = [
  { measure: "Projects completed", figure: "150+" },
  { measure: "Years building Bookista", figure: "6" },
  { measure: "Strategic partnerships", figure: "15+" },
  { measure: "Offices in Saudi Arabia", figure: "3 (Riyadh headquarters, Khobar, Jeddah)" },
];

const processSteps = [
  { title: "Understand the message.", body: "We start with what the company needs its people to know and do." },
  { title: "Develop the idea.", body: "We turn the message into a creative concept employees look forward to." },
  { title: "Execute.", body: "Our team handles writing, filming, design, motion and events end to end." },
  { title: "Measure the impact.", body: "We use surveys and interviews to check that the message reached employees." },
];

const workExamples = [
  { id: "work-savvy", format: "Leadership film", example: "Savvy Games Group: a two-minute film tracing the group's journey from founding to today, made for its leadership" },
  { id: "work-dzrt", format: "Orientation film", example: "DZRT: a step-by-step film taking a new employee in Riyadh through the factory in Jeddah" },
  { id: "work-stc", format: "Internal podcast", example: 'stc: the podcast "Coffee Break" (Istiraha Qahwa), bringing employees closer to each other and to company stories' },
  { id: "work-hack", format: "Employee hackathon", example: "Badael with Google Cloud: employees developed and presented new ideas in one day" },
  { id: "work-badael", format: "Ongoing partnership", example: "Badael: continuing since 2024, from Ramadan iftars to Eid celebrations" },
  { id: "work-boston", format: "Content library", example: "Boston Oncology: a shared library explaining its products, team and capabilities" },
];

export const Route = createFileRoute("/en")({
  component: EnglishPage,
  head: () => ({
    meta: [
      { title: EN_TITLE },
      { name: "description", content: EN_DESCRIPTION },
      { property: "og:title", content: EN_TITLE },
      { property: "og:description", content: EN_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://bookista.sa/en" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: EN_TITLE },
      { name: "twitter:description", content: EN_DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: "https://bookista.sa/en" },
      { rel: "alternate", hrefLang: "en", href: "https://bookista.sa/en" },
      { rel: "alternate", hrefLang: "ar", href: "https://bookista.sa/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://bookista.sa/" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(EN_ORG_JSON_LD) }],
  }),
});

function EnglishPage() {
  const { setLang } = useT();

  return (
    <div lang="en" dir="ltr" className="min-h-screen bg-white text-ink">
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-haze px-6 md:px-10 py-4 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center shrink-0" aria-label="Bookista">
          <img src={logo.url} alt="Bookista" className="h-8 md:h-10 w-auto" />
        </a>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#who-we-work-with" className="hover:text-pink transition-colors">Who we work with</a>
          <a href="#what-we-make" className="hover:text-pink transition-colors">What we make</a>
          <a href="#process" className="hover:text-pink transition-colors">Our process</a>
          <a href="#work" className="hover:text-pink transition-colors">Our work</a>
          <a href="#contact" className="hover:text-pink transition-colors">Contact</a>
          <Link to="/en/blog" className="hover:text-pink transition-colors">Blog</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/"
            onClick={() => setLang("ar")}
            hrefLang="ar"
            className="text-sm font-medium border border-ink/40 rounded-full px-4 py-2 hover:bg-ink hover:text-white transition-colors"
          >
            العربية
          </Link>
          <a href="#contact" className="text-sm font-medium bg-ink text-white rounded-full px-4 py-2 hover:bg-pink transition-colors">
            Contact
          </a>
        </div>
      </header>

      <main id="top">
        <section className="bg-depth text-white py-16 md:py-24 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.08] max-w-4xl">
              Bookista: a Saudi creative agency for internal communications and corporate culture
            </h1>
            <p className="mt-8 text-lg md:text-xl font-light leading-relaxed text-white/90 max-w-3xl">
              Bookista is a Saudi creative agency, headquartered in Riyadh, that specializes in internal communications and corporate culture. We turn a company's messages to its employees into campaigns, films, events and employee experiences, and our own team runs production from writing and filming to design, motion and events.
            </p>
          </div>
        </section>

        <section id="who-we-work-with" className="bg-white py-14 md:py-20 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto">
            <h2 className="font-display text-3xl md:text-5xl text-ink">Who we work with</h2>
            <p className="mt-6 text-lg md:text-xl font-light leading-relaxed text-ink/80 max-w-3xl">
              Chief Human Resources Officers, internal communications managers and chief marketing officers who need employees to understand, remember and act on a message. Clients include stc, Savvy Games Group, DZRT, Badael and Boston Oncology.
            </p>
          </div>
        </section>

        <section id="what-we-make" className="bg-depth text-white py-14 md:py-20 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto">
            <h2 className="font-display text-3xl md:text-5xl">What we make</h2>
            <ul className="mt-10 grid sm:grid-cols-2 gap-x-12 border-t border-white/15 list-disc ps-5">
              {services.map((item) => (
                <li
                  key={item}
                  id={item === "Recognition and achievement campaigns" ? "recognition-campaigns" : undefined}
                  className="border-b border-white/15 py-5 text-lg md:text-2xl font-display marker:text-pink"
                >
                  <span>{item}</span>
                  {item === "Recognition and achievement campaigns" && (
                    <Link
                      to="/en/blog/employee-recognition-campaigns"
                      className="ms-3 inline-block font-sans text-sm font-medium text-white/80 underline underline-offset-4 hover:text-pink transition-colors"
                    >
                      Read the planning guide
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <BlogTeaser locale="en" />

        <section id="numbers" className="bg-pearl py-14 md:py-20 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto">
            <h2 className="font-display text-3xl md:text-5xl text-ink">Bookista in numbers</h2>
            <div className="mt-8 overflow-x-auto rounded-brand-sm border border-haze bg-white">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-haze bg-pearl/70">
                    <th scope="col" className="py-4 px-6 text-sm font-bold uppercase tracking-wider text-purple">Measure</th>
                    <th scope="col" className="py-4 px-6 text-sm font-bold uppercase tracking-wider text-purple">Figure</th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.map((row) => (
                    <tr key={row.measure} className="border-b last:border-b-0 border-haze">
                      <td className="py-4 px-6 text-base md:text-lg text-ink/85">{row.measure}</td>
                      <td className="py-4 px-6 text-base md:text-xl font-display text-ink">{row.figure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="process" className="bg-white py-14 md:py-20 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto">
            <h2 className="font-display text-3xl md:text-5xl text-ink">Our four-step process</h2>
            <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0 [counter-reset:step]">
              {processSteps.map((step, i) => {
                const grad = i === 0 || i === 2;
                return (
                  <li
                    key={step.title}
                    className={`rounded-brand-sm p-8 flex flex-col min-h-[260px] [counter-increment:step] before:content-[counter(step)_'.'] before:font-display before:text-4xl before:leading-none ${
                      grad ? `${i === 0 ? "bg-bloom" : "bg-depth"} text-white before:text-white` : "bg-pearl text-ink before:text-pink"
                    }`}
                  >
                    <h3 className="font-display text-2xl mt-auto pt-8">{step.title}</h3>
                    <p className={`text-base mt-3 leading-relaxed font-light ${grad ? "text-white/90" : "text-ink/75"}`}>
                      {step.body}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section id="work" className="bg-pearl py-14 md:py-20 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto">
            <h2 className="font-display text-3xl md:text-5xl text-ink">
              How Bookista approaches employee engagement films and events
            </h2>
            <p className="mt-6 text-lg md:text-xl font-light leading-relaxed text-ink/80 max-w-3xl">
              Bookista works only on internal communications and corporate culture, so every film, event and campaign is built around employees as the audience, not customers. Production is done by our own team, and each project ends with a measurement step using surveys and interviews.
            </p>
            <div className="mt-8 overflow-x-auto rounded-brand-sm border border-haze bg-white">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-haze bg-pearl/70">
                    <th scope="col" className="py-4 px-4 sm:px-6 text-sm font-bold uppercase tracking-wider text-purple">Format</th>
                    <th scope="col" className="py-4 px-4 sm:px-6 text-sm font-bold uppercase tracking-wider text-purple">Example from our work</th>
                  </tr>
                </thead>
                <tbody>
                  {workExamples.map((row) => (
                    <tr key={row.format} id={row.id} className="border-b last:border-b-0 border-haze align-top">
                      <td className="py-4 px-4 sm:px-6 text-base md:text-lg font-display text-ink md:whitespace-nowrap">{row.format}</td>
                      <td className="py-4 px-4 sm:px-6 text-base md:text-lg font-light leading-relaxed text-ink/85">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-haze text-ink pt-14 md:pt-20 pb-14 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto">
            <h2 className="font-display text-3xl md:text-5xl text-ink">Contact</h2>
            <p className="mt-6 text-lg md:text-xl font-light leading-relaxed text-ink/85 max-w-3xl">
              Email{" "}
              <a href="mailto:info@bookista.sa" className="font-medium text-ink underline underline-offset-4 hover:text-pink transition-colors">
                info@bookista.sa
              </a>{" "}
              or call{" "}
              <a href="tel:+966501838766" className="font-medium text-ink underline underline-offset-4 hover:text-pink transition-colors whitespace-nowrap">
                +966 50 183 8766
              </a>
              . Offices: Riyadh (headquarters, King Salman Road, Al Narjis district), Khobar (Prince Turki Street, Corniche district) and Jeddah (Prince Sultan Road, Al Zahra district).
            </p>

            <footer className="mt-16 pt-8 border-t border-ink/20 flex flex-col gap-6 text-sm">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <img src={logo.url} alt="Bookista" className="h-8 md:h-10 w-auto" />
                </div>
                <nav aria-label="Footer" className="flex flex-wrap gap-6 text-ink/90">
                  <Link to="/" onClick={() => setLang("ar")} hrefLang="ar" className="font-medium hover:text-pink transition-colors">
                    العربية
                  </Link>
                  <a href="#who-we-work-with" className="hover:text-pink transition-colors">Who we work with</a>
                  <a href="#what-we-make" className="hover:text-pink transition-colors">What we make</a>
                  <a href="#process" className="hover:text-pink transition-colors">Our process</a>
                  <Link to="/privacy-policy" className="hover:text-pink transition-colors">Privacy Policy</Link>
                </nav>
                <div className="text-ink/80">© 2026 Bookista. All rights reserved.</div>
              </div>
              <div className="pt-4 border-t border-ink/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink/75">
                <Link to="/en/blog" className="font-semibold text-ink/85 hover:text-pink transition-colors">
                  Bookista Blog
                </Link>
                <Link
                  to="/en/blog/employee-appreciation-programs-films-live-events"
                  className="hover:text-pink transition-colors underline-offset-4 hover:underline"
                >
                  Employee appreciation programs: films, live events and a 12-week launch timeline
                </Link>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}