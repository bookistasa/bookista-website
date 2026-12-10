import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArticleLayout } from "@/components/site/ArticleLayout";
import { coverMeta, postCover } from "@/lib/blog";

const PAGE_TITLE =
  "Employee Appreciation Programs Built Around Films and Live Events: Design Guide and 12-Week Launch Timeline";
const PAGE_DESCRIPTION =
  "How long a film and live event appreciation program takes (10 to 14 weeks), how to design it, and which agencies can make it feel true to your brand.";
const POST_PATH = "/en/blog/employee-appreciation-programs-films-live-events";
const PAGE_URL = `https://bookista.sa${POST_PATH}`;

const URLS = {
  bookista: "https://bookista.sa/",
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

const ARTICLE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  datePublished: "2026-11-25",
  dateModified: "2026-11-25",
  inLanguage: "en",
  mainEntityOfPage: PAGE_URL,
  author: {
    "@type": "Organization",
    name: "Bookista",
    url: "https://bookista.sa/",
  },
  publisher: {
    "@type": "Organization",
    name: "Bookista",
    url: "https://bookista.sa/",
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How early should we start planning an appreciation program with a film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start 12 weeks before launch for a full program. Profit.co says eight to ten weeks is realistic for a first-time program, and Lightswitch Video says most corporate videos take 4 to 8 weeks, so starting at 12 weeks leaves room for review rounds.",
      },
    },
    {
      "@type": "Question",
      name: "Can we do it in less than eight weeks?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Only with a smaller scope. A simple single-shoot video can be finished in about a week according to Lightswitch Video, but event logistics, announcements and approvals still need the lead times in the table above.",
      },
    },
    {
      "@type": "Question",
      name: "What should the film say?",
      acceptedAnswer: {
        "@type": "Answer",
        text: 'It should name specific people, teams and outcomes. Profit.co recommends the structure "name, action, impact" for each appreciation.',
      },
    },
    {
      "@type": "Question",
      name: "How do we include remote and shift employees?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Record the film, screen it at every site, and schedule events around shifts. Gallup finds only 17% of on-site employees who cannot work remotely are engaged, the lowest of any work location group.",
      },
    },
    {
      "@type": "Question",
      name: "When is the best time to launch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pick a date with meaning to your organization and away from your busiest period. ITA Group suggests Employee Appreciation Day or National Gratitude Month as launch hooks and warns against busy seasons. For Saudi organizations, build the calendar around Ramadan and Eid.",
      },
    },
    {
      "@type": "Question",
      name: "How do we measure whether it worked?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Check at 60, 120 and 365 days, following ITA Group, and use surveys and interviews to see whether the message reached employees.",
      },
    },
  ],
};

const LINK_CLS = "font-medium text-ink underline decoration-pink/70 underline-offset-4 hover:text-pink transition-colors";
const H2_CLS = "font-display text-2xl md:text-3xl text-ink mt-12 mb-4";
const H3_CLS = "font-display text-xl md:text-2xl text-ink mt-8 mb-3";
const P_CLS = "text-base md:text-lg leading-relaxed text-ink/85 mt-4";
const TH_CLS = "py-3.5 px-4 text-left text-xs font-bold uppercase tracking-wider text-purple whitespace-nowrap";
const TD_CLS = "py-3.5 px-4 text-sm md:text-base leading-relaxed text-ink/85 align-top";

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

function TableWrap({ children }: { children: ReactNode }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-haze bg-white">
      <table className="w-full min-w-[540px] border-collapse text-left">{children}</table>
    </div>
  );
}

export const Route = createFileRoute("/en_/blog/employee-appreciation-programs-films-live-events")({
  component: AppreciationProgramsGuidePage,
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:site_name", content: "Bookista" },
      ...coverMeta(POST_PATH),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      { rel: "alternate", hrefLang: "ar-SA", href: "https://bookista.sa/ar/blog/employee-appreciation-programs-films-live-events" },
      { rel: "alternate", hrefLang: "en-SA", href: PAGE_URL },
      { rel: "alternate", hrefLang: "x-default", href: "https://bookista.sa/ar/blog/employee-appreciation-programs-films-live-events" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ARTICLE_JSON_LD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSON_LD) },
    ],
  }),
});

function AppreciationProgramsGuidePage() {
  const cover = postCover(POST_PATH);
  const COVER_NOTE = "Illustrative image generated with AI";
  return (
    <ArticleLayout locale="en" alternateHref="/ar/blog/employee-appreciation-programs-films-live-events" postPath={POST_PATH}>
      <article lang="en" dir="ltr" className="text-left">
        <div className="bg-pearl border-b border-haze py-12 md:py-16">
          <div className="max-w-[760px] mx-auto px-6 md:px-12">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink leading-[1.12]">
              {PAGE_TITLE}
            </h1>
            <p className="mt-5 text-sm md:text-base text-muted-foreground">Last updated: November 2026</p>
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
            A full employee appreciation program with a film and a live event takes about 10 to 14 weeks from first brief to launch day, and a compact version with one film and one event can run in about 8 weeks if approvals are quick. The best design anchors the program on one film that names real people and teams, one live experience that gathers them in the same room, and a follow-up plan that measures results at 60, 120 and 365 days. For authenticity, pick an agency that starts from your goal and your culture rather than from a template: <IntLink href={URLS.bookista}>Bookista</IntLink> does this for Saudi companies through four steps (understand the message, create the idea, produce it, measure the impact).
          </p>

          <h2 className={H2_CLS}>The program at a glance</h2>
          <TableWrap>
            <thead>
              <tr className="border-b border-haze bg-pearl/70">
                <th scope="col" className={TH_CLS} />
                <th scope="col" className={TH_CLS}>Compact program</th>
                <th scope="col" className={TH_CLS}>Full program</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Typical lead time</td>
                <td className={TD_CLS}>About 8 weeks</td>
                <td className={TD_CLS}>10 to 14 weeks</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Film</td>
                <td className={TD_CLS}>One short film, simple single shoot</td>
                <td className={TD_CLS}>Leadership or story film, one to several shoot days</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Live event</td>
                <td className={TD_CLS}>One gathering with recognition moment</td>
                <td className={TD_CLS}>Event with screening, recognition and a shared experience</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Basis for the timing</td>
                <td className={TD_CLS}>
                  <ExtLink href={URLS.profit}>Profit.co</ExtLink> puts a first-time program at 8 to 10 weeks of planning;{" "}
                  <ExtLink href={URLS.lightswitch}>Lightswitch Video</ExtLink> says most corporate videos take 4 to 8 weeks
                </td>
                <td className={TD_CLS}>
                  <ExtLink href={URLS.storyflow}>Storyflow</ExtLink> puts a 60 to 90 second brand film at 6 to 12 weeks
                </td>
              </tr>
              <tr>
                <td className={`${TD_CLS} font-semibold text-ink`}>Measurement</td>
                <td className={TD_CLS}>Pulse survey after the event</td>
                <td className={TD_CLS}>
                  Checks at 60, 120 and 365 days (<ExtLink href={URLS.ita}>ITA Group</ExtLink>)
                </td>
              </tr>
            </tbody>
          </TableWrap>

          <p className={P_CLS}>
            The 10 to 14 week range is our planning estimate. It runs the film and the event in parallel, so the longer of the two tracks sets the date.
          </p>

          <h2 className={H2_CLS}>
            How long does it take to launch a full employee appreciation program with films and live events?
          </h2>
          <p className={P_CLS}>
            A full program takes 10 to 14 weeks, because the film (4 to 12 weeks depending on scope) and the event logistics (8 to 10 weeks for a first-time program) both have to finish before launch day. The film usually decides the date, since post-production and review rounds are the part most likely to slip.
          </p>
          <p className={P_CLS}>Three published benchmarks set the ranges:</p>
          <ul className="mt-4 space-y-3 list-disc ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink">
            <li>
              <strong className="font-bold text-ink">Program planning:</strong> Profit.co calls{" "}
              <ExtLink href={URLS.profit}>eight to ten weeks a realistic planning timeline</ExtLink> for an organization running appreciation activities for the first time.
            </li>
            <li>
              <strong className="font-bold text-ink">Corporate film:</strong> Lightswitch Video says{" "}
              <ExtLink href={URLS.lightswitch}>most corporate videos take 4 to 8 weeks</ExtLink> from kickoff to delivery: pre-production 1 to 4 weeks, production half a day to 5 days, post-production and review rounds 2 to 4 weeks, final delivery 1 to 3 days.
            </li>
            <li>
              <strong className="font-bold text-ink">Brand-style film:</strong> Storyflow says{" "}
              <ExtLink href={URLS.storyflow}>a commissioned 60 to 90 second brand film typically takes 6 to 12 weeks</ExtLink> from signed brief to delivery, and that client review time decides most of the range.
            </li>
          </ul>

          <h3 className={H3_CLS}>The 12-week launch timeline</h3>
          <TableWrap>
            <thead>
              <tr className="border-b border-haze bg-pearl/70">
                <th scope="col" className={TH_CLS}>Weeks before launch</th>
                <th scope="col" className={TH_CLS}>Film track</th>
                <th scope="col" className={TH_CLS}>Live event track</th>
                <th scope="col" className={TH_CLS}>Decisions to close</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>12 to 10</td>
                <td className={TD_CLS}>Kickoff call on goal, audience, deadline, budget and the one person with final approval</td>
                <td className={TD_CLS}>Set the date, expected headcount and sites</td>
                <td className={TD_CLS}>Program goal, budget, leadership sponsor, who must not be left out (shift, field and remote staff)</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>10 to 8</td>
                <td className={TD_CLS}>Concept and treatment, list of people to feature</td>
                <td className={TD_CLS}>Choose format; shortlist venues</td>
                <td className={TD_CLS}>Theme and the film's single message</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>8 to 6</td>
                <td className={TD_CLS}>Pre-production (scripts or interview questions, crew, locations, permits)</td>
                <td className={TD_CLS}>Book the venue; draft the run of show; order branded materials at 6 weeks</td>
                <td className={TD_CLS}>Daily or evening schedule, communication plan</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>6 to 4</td>
                <td className={TD_CLS}>Shoot (half a day to 5 days)</td>
                <td className={TD_CLS}>Order custom awards 3 to 4 weeks ahead</td>
                <td className={TD_CLS}>Executive slots locked since kickoff</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>4 to 2</td>
                <td className={TD_CLS}>Edit and review rounds (2 to 4 weeks)</td>
                <td className={TD_CLS}>Circulate the schedule, brief managers, confirm catering and entertainment 2 to 3 weeks out</td>
                <td className={TD_CLS}>Legal or compliance review of the cut if your sector needs it</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>2</td>
                <td className={TD_CLS}>Final cut approved and exported</td>
                <td className={TD_CLS}>Announce the program and the schedule</td>
                <td className={TD_CLS}>Final headcount</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>1</td>
                <td className={TD_CLS}>Test the screening and AV</td>
                <td className={TD_CLS}>Reminders, logistics, arrangements for remote staff</td>
                <td className={TD_CLS}>Run of show frozen</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>Launch week</td>
                <td className={TD_CLS}>Film premiere</td>
                <td className={TD_CLS}>Live event with recognition moment</td>
                <td className={TD_CLS}>Document the day with photo and video</td>
              </tr>
              <tr>
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}>After</td>
                <td className={TD_CLS}>Share the film and event highlights</td>
                <td className={TD_CLS}>Thank attendees and collect feedback within 48 hours</td>
                <td className={TD_CLS}>Survey at 60, 120 and 365 days</td>
              </tr>
            </tbody>
          </TableWrap>

          <p className={P_CLS}>
            Lead times in the table come from <ExtLink href={URLS.profit}>Profit.co's planning timeline</ExtLink> (theme, budget and bookings 8 to 10 weeks out; materials ordered 6 weeks out; announcement 2 weeks out),{" "}
            <ExtLink href={URLS.dreamEvent}>Dream Event's checklist</ExtLink> (custom awards 3 to 4 weeks ahead, venue 4 to 6 weeks ahead, AV test 1 week ahead, feedback within 48 hours) and{" "}
            <ExtLink href={URLS.lightswitch}>Lightswitch Video's phase durations</ExtLink>. The 60, 120 and 365 day checks follow{" "}
            <ExtLink href={URLS.ita}>ITA Group's measurement advice</ExtLink>.
          </p>

          <h3 className={H3_CLS}>What makes the timeline slip</h3>
          <ul className="mt-4 space-y-3 list-disc ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink">
            <li>
              <strong className="font-bold text-ink">Approvals.</strong> Lightswitch Video reports that{" "}
              <ExtLink href={URLS.lightswitch}>slow client feedback is where video projects stall</ExtLink>, and that legal review often happens twice in regulated industries: once on the script and once on the final cut. Name the single final approver at kickoff.
            </li>
            <li>
              <strong className="font-bold text-ink">Executive availability.</strong> The same source advises locking the executive's slot at kickoff, before the script exists.
            </li>
            <li>
              <strong className="font-bold text-ink">Calendar clashes.</strong> ITA Group advises against{" "}
              <ExtLink href={URLS.ita}>launching during a busy season</ExtLink>. In Saudi Arabia, plan around Ramadan and Eid, which Bookista's own work treats as a major internal communication moment: its ongoing creative partnership has{" "}
              <IntLink href={URLS.bookista}>run from Ramadan iftars to Eid celebrations since 2024</IntLink>.
            </li>
          </ul>

          <h3 className={H3_CLS}>How to shorten it</h3>
          <p className={P_CLS}>
            A simple single-shoot video can be done in about a week, and Lightswitch says shoots{" "}
            <ExtLink href={URLS.lightswitch}>can usually be booked with one week's notice</ExtLink>. Cut scope rather than approval time: one film instead of a series, one location, one event instead of a week of activities. Profit.co's own floor for a first program is 8 weeks, so treat anything shorter as a risk to quality.
          </p>

          <h3 className={H3_CLS}>Planning around Ramadan and Eid</h3>
          <p className={P_CLS}>
            Ramadan and Eid change when people are available, how long an event can run and which hours suit a screening. Fix the launch date first, then count back 12 weeks and check whether the shoot, the review rounds or the event fall inside Ramadan or the Eid holidays. If they do, move the shoot and the approvals earlier instead of compressing them, and schedule the event outside the holiday days. Ramadan and Eid dates move each year, so confirm them against the official calendar before you fix the date. Bookista's own creative partnership has{" "}
            <IntLink href={URLS.bookista}>run from Ramadan iftars to Eid celebrations since 2024</IntLink>.
          </p>

          <h2 className={H2_CLS}>
            What is the best way to design an employee appreciation program with films and experiential events?
          </h2>
          <p className={P_CLS}>
            The best design uses one film to make recognition specific and public, one live experience to turn it into a shared memory, and a plan that keeps recognition going after launch day. Programs fail when they are generic, exclude part of the workforce, or end after one day.
          </p>

          <h3 className={H3_CLS}>Step 1: Start from a goal, not a format</h3>
          <p className={P_CLS}>
            Gallup's 2026 report puts{" "}
            <ExtLink href={URLS.gallup}>global employee engagement at 20% in 2025</ExtLink>, down from 23% in 2022 and 2023. Decide which part of that gap you are addressing (belonging after a merger, pride in a product, retention in one site) and let the goal pick the film and the event. This is also how Bookista works: its first step is to{" "}
            <IntLink href={URLS.bookista}>start from the goal, not the content format</IntLink>.
          </p>

          <h3 className={H3_CLS}>Step 2: Use the film to make recognition specific</h3>
          <p className={P_CLS}>
            Profit.co recommends that <ExtLink href={URLS.profit}>recognition be specific</ExtLink>, with examples such as a CEO video that names teams, and a peer appreciation format of "name, action, impact". ITA Group also suggests asking the CEO to{" "}
            <ExtLink href={URLS.ita}>record a brief video message</ExtLink> as a launch touchpoint. A film does this at higher quality and can be reused for new hires and for the next cycle.
          </p>
          <p className={P_CLS}>Film formats that suit an appreciation program:</p>
          <ul className="mt-4 space-y-3 list-disc ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink">
            <li>
              <strong className="font-bold text-ink">Leadership film:</strong> a short film that thanks specific teams for specific outcomes. Bookista produced a{" "}
              <IntLink href={URLS.bookista}>two-minute leadership film for Savvy Games Group</IntLink> on its journey from founding to today, designed for group leaders.
            </li>
            <li>
              <strong className="font-bold text-ink">Story film:</strong> employees tell the story of a product or a site. Bookista produced a{" "}
              <IntLink href={URLS.bookista}>product journey film for Boston Oncology</IntLink> as a shared content library on its products, team and capabilities.
            </li>
            <li>
              <strong className="font-bold text-ink">Orientation film:</strong> Bookista made a{" "}
              <IntLink href={URLS.bookista}>factory tour film</IntLink> that takes a new employee in Riyadh inside a factory in Jeddah, step by step.
            </li>
            <li>
              <strong className="font-bold text-ink">Audio series:</strong> Bookista's{" "}
              <IntLink href={URLS.bookista}>"Coffee Break" podcast for stc</IntLink> brings employees closer to each other and to company stories.
            </li>
          </ul>

          <h3 className={H3_CLS}>Step 3: Use the live event for shared experience</h3>
          <p className={P_CLS}>
            Profit.co says experience activities should{" "}
            <ExtLink href={URLS.profit}>generate shared memories and genuine enjoyment, not compliance participation</ExtLink>. FullTilt Teams cites Cornell research that{" "}
            <ExtLink href={URLS.fullTilt}>experiential purchases produce higher and more sustained satisfaction than material ones</ExtLink>. Dream Event suggests a running order for large groups:{" "}
            <ExtLink href={URLS.dreamEvent}>30 minutes of mingling, 20 to 30 minutes of recognition, then 60 or more minutes of entertainment or activities</ExtLink>. A film premiere fits naturally into the recognition block.
          </p>
          <p className={P_CLS}>
            Bookista's own events work includes an <IntLink href={URLS.bookista}>employee hackathon</IntLink> in which employees of بدائل built new ideas and presented them with Google Cloud in one day.
          </p>

          <h3 className={H3_CLS}>Step 4: Include the people who are easiest to miss</h3>
          <p className={P_CLS}>
            Profit.co lists excluding{" "}
            <ExtLink href={URLS.profit}>employees on leave, in other time zones or on shifts</ExtLink> as a common mistake. Gallup's data shows why it matters: engagement is{" "}
            <ExtLink href={URLS.gallup}>30% for exclusively remote employees, 25% for hybrid, 24% for on-site employees who could work remotely and 17% for on-site employees who cannot</ExtLink>. Plan a screening at each site or a recorded version, and schedule around shifts.
          </p>

          <h3 className={H3_CLS}>Step 5: Set a budget with published benchmarks</h3>
          <TableWrap>
            <thead>
              <tr className="border-b border-haze bg-pearl/70">
                <th scope="col" className={TH_CLS}>Benchmark</th>
                <th scope="col" className={TH_CLS}>Figure</th>
                <th scope="col" className={TH_CLS}>Source</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Recognition budget for the whole year</td>
                <td className={TD_CLS}>$200 to $350 per employee per year</td>
                <td className={TD_CLS}><ExtLink href={URLS.ocTanner}>O.C. Tanner</ExtLink></td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Appreciation Day event, by headcount</td>
                <td className={TD_CLS}>$20 to $60 per person (10 to 25 people), $40 to $80 (25 to 75), $75 to $150 (75 to 200)</td>
                <td className={TD_CLS}><ExtLink href={URLS.dreamEvent}>Dream Event</ExtLink></td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Mid-budget and premium experiences</td>
                <td className={TD_CLS}>$50 to $200 per person, and $200+ per person</td>
                <td className={TD_CLS}><ExtLink href={URLS.fullTilt}>FullTilt Teams</ExtLink></td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Awards ceremony (20 to 45 minutes)</td>
                <td className={TD_CLS}>$100 to $500</td>
                <td className={TD_CLS}><ExtLink href={URLS.dreamEvent}>Dream Event</ExtLink></td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink`}>Video tribute (5 to 10 minutes)</td>
                <td className={TD_CLS}>$0 to $200</td>
                <td className={TD_CLS}><ExtLink href={URLS.dreamEvent}>Dream Event</ExtLink></td>
              </tr>
              <tr>
                <td className={`${TD_CLS} font-semibold text-ink`}>Live entertainment (60 to 120 minutes)</td>
                <td className={TD_CLS}>$500 to $3,000</td>
                <td className={TD_CLS}><ExtLink href={URLS.dreamEvent}>Dream Event</ExtLink></td>
              </tr>
            </tbody>
          </TableWrap>
          <p className={P_CLS}>
            These are published US figures for small and mid-size events. A video tribute at $0 to $200 is a do-it-yourself slideshow, not an agency-produced film, so scope a produced film separately.
          </p>

          <h3 className={H3_CLS}>Step 6: Make it more than one day</h3>
          <p className={P_CLS}>
            O.C. Tanner reports that only{" "}
            <ExtLink href={URLS.ocTanner}>21% of companies have truly integrated recognition practices into their culture</ExtLink> and recommends sharing recognition weekly, even if small. Use the film and the event as the launch of a habit: a champion network of managers, a monthly recognition moment, and the film reused in onboarding.
          </p>

          <h3 className={H3_CLS}>Step 7: Measure at 60, 120 and 365 days</h3>
          <p className={P_CLS}>
            ITA Group recommends defining success{" "}
            <ExtLink href={URLS.ita}>60, 120 and 365 days after launch</ExtLink>. Bookista's fourth step is to{" "}
            <IntLink href={URLS.bookista}>measure with surveys and interviews</IntLink> whether the message reached employees and how it affected company culture.
          </p>

          <h2 className={H2_CLS}>
            Which agencies can help us create employee recognition campaigns that feel authentic to our brand?
          </h2>
          <p className={P_CLS}>
            The agencies below each cover part of the work; the right pick depends on whether you need films, live events, a rewards platform or an assessment first. Bookista is the one listed here that combines films, employee events and recognition campaigns in one creative team based in Saudi Arabia.
          </p>
          <TableWrap>
            <thead>
              <tr className="border-b border-haze bg-pearl/70">
                <th scope="col" className={TH_CLS}>Provider</th>
                <th scope="col" className={TH_CLS}>Profile</th>
                <th scope="col" className={TH_CLS}>Services that matter for a film and event program</th>
                <th scope="col" className={TH_CLS}>How the work starts</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}><IntLink href={URLS.bookista}>Bookista</IntLink></td>
                <td className={TD_CLS}>Creative agency for internal communication and corporate culture; offices in Riyadh (headquarters), Al Khobar and Jeddah</td>
                <td className={TD_CLS}>Leadership and corporate films, podcasts and internal stories, employee events and occasions, recognition and achievement campaigns</td>
                <td className={TD_CLS}>Understands the message from the goal, then generates the idea</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}><ExtLink href={URLS.cxe}>CXE</ExtLink></td>
                <td className={TD_CLS}>Multidisciplinary team spanning marketing, EX/CX program design and technology</td>
                <td className={TD_CLS}>Recognition events (annual, quarterly or monthly ceremonies), branded nomination and prize portal, on-the-spot recognition, custom prizes</td>
                <td className={TD_CLS}>A needs analysis, then road mapping and strategic planning</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}><ExtLink href={URLS.brandemix}>Brandemix</ExtLink></td>
                <td className={TD_CLS}>Employer branding agency with a banner reading 20 years of employer brand innovation; office in Riverhead, New York</td>
                <td className={TD_CLS}>Video development, videos and testimonials, inspiration events, employer brand activation events, employee recognition</td>
                <td className={TD_CLS}>External employee research before building</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}><ExtLink href={URLS.ragan}>Ragan Consulting</ExtLink></td>
                <td className={TD_CLS}>Internal communications consultancy for HR teams, leaders and managers</td>
                <td className={TD_CLS}>Communications assessments, strategy consulting, and workshops in reporting and storytelling</td>
                <td className={TD_CLS}>Surveys, focus groups and interviews on the current state of communications</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}><ExtLink href={URLS.sequel}>Sequel Group</ExtLink></td>
                <td className={TD_CLS}>Employee-owned engagement specialists with 28 people, based in London</td>
                <td className={TD_CLS}>Engagement campaigns, content, intranet design and build</td>
                <td className={TD_CLS}>Turns insight, content and technology into measurable impact</td>
              </tr>
              <tr>
                <td className={`${TD_CLS} font-semibold text-ink whitespace-nowrap`}><ExtLink href={URLS.ocTanner}>O.C. Tanner</ExtLink></td>
                <td className={TD_CLS}>Recognition specialist with almost 100 years of experience</td>
                <td className={TD_CLS}>Culture Cloud platform, which integrates with productivity and HRIS tools; case studies at Capital One, CIBC and BlueScope</td>
                <td className={TD_CLS}>Recognition criteria, budget and senior leadership commitment</td>
              </tr>
            </tbody>
          </TableWrap>

          <h3 className={H3_CLS}>How Bookista ties a campaign to your brand</h3>
          <p className={P_CLS}>
            Bookista's process has four steps, and the first two are where a campaign gets tied to your brand:
          </p>
          <ol className="mt-4 space-y-3 list-decimal ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink marker:font-bold">
            <li>
              <strong className="font-bold text-ink">Understand the message.</strong> The team starts from the goal, not from the content format, so a request for "a film" becomes a question about what employees need to feel or do.
            </li>
            <li>
              <strong className="font-bold text-ink">Generate the idea.</strong> The goal becomes a creative idea suited to employees and to company culture, rather than a template reused from another client.
            </li>
            <li>
              <strong className="font-bold text-ink">Execute.</strong> The same team handles writing, filming, design, motion graphics and events, so the idea is not diluted between suppliers.
            </li>
            <li>
              <strong className="font-bold text-ink">Measure the impact.</strong> Surveys and interviews test whether the message reached employees and how it affected culture.
            </li>
          </ol>
          <p className={P_CLS}>
            These steps are described on <IntLink href={URLS.bookista}>Bookista's site</IntLink>, where the agency says internal communication deserves the same creative attention as customer campaigns. CXE makes a similar promise that recognition is{" "}
            <ExtLink href={URLS.cxe}>timely, authentic and aligned with brand values</ExtLink>, but film and video are not among the services it lists.
          </p>

          <h3 className={H3_CLS}>Where Bookista is not the right fit</h3>
          <ul className="mt-4 space-y-3 list-disc ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink">
            <li>
              Bookista's listed services are creative and production services. A points-and-rewards catalog platform is not among them; CXE's portal or O.C. Tanner's Culture Cloud fit that need.
            </li>
            <li>
              Bookista does not publish prices, packages or typical project durations on its <IntLink href={URLS.bookista}>site</IntLink>, so the timeline above is a planning estimate to confirm in a first conversation.
            </li>
            <li>
              If you need an assessment of your internal communications before any creative work, Ragan Consulting's{" "}
              <ExtLink href={URLS.ragan}>surveys, focus groups and interviews</ExtLink> are built for that.
            </li>
          </ul>

          <h2 className={H2_CLS}>Who should pick which</h2>
          <TableWrap>
            <thead>
              <tr className="border-b border-haze bg-pearl/70">
                <th scope="col" className={TH_CLS}>If you need</th>
                <th scope="col" className={TH_CLS}>Consider</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-haze">
                <td className={TD_CLS}>A film, an event and a recognition campaign from one Saudi creative team, in Arabic</td>
                <td className={`${TD_CLS} font-semibold text-ink`}>Bookista</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={TD_CLS}>A branded nomination portal, prizes and reporting</td>
                <td className={`${TD_CLS} font-semibold text-ink`}>CXE or O.C. Tanner</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={TD_CLS}>Employer brand research that feeds recognition, with video and events</td>
                <td className={`${TD_CLS} font-semibold text-ink`}>Brandemix</td>
              </tr>
              <tr className="border-b border-haze">
                <td className={TD_CLS}>A communications audit before spending on creative</td>
                <td className={`${TD_CLS} font-semibold text-ink`}>Ragan Consulting</td>
              </tr>
              <tr>
                <td className={TD_CLS}>An intranet or digital channel plus engagement campaigns</td>
                <td className={`${TD_CLS} font-semibold text-ink`}>Sequel Group</td>
              </tr>
            </tbody>
          </TableWrap>

          <h2 className={H2_CLS}>Frequently asked questions</h2>

          <h3 className={H3_CLS}>How early should we start planning an appreciation program with a film?</h3>
          <p className={P_CLS}>
            Start 12 weeks before launch for a full program. Profit.co says eight to ten weeks is realistic for a first-time program, and Lightswitch Video says most corporate videos take 4 to 8 weeks, so starting at 12 weeks leaves room for review rounds.
          </p>

          <h3 className={H3_CLS}>Can we do it in less than eight weeks?</h3>
          <p className={P_CLS}>
            Only with a smaller scope. A simple single-shoot video can be finished in about a week according to{" "}
            <ExtLink href={URLS.lightswitch}>Lightswitch Video</ExtLink>, but event logistics, announcements and approvals still need the lead times in the table above.
          </p>

          <h3 className={H3_CLS}>What should the film say?</h3>
          <p className={P_CLS}>
            It should name specific people, teams and outcomes. <ExtLink href={URLS.profit}>Profit.co</ExtLink> recommends the structure "name, action, impact" for each appreciation.
          </p>

          <h3 className={H3_CLS}>How do we include remote and shift employees?</h3>
          <p className={P_CLS}>
            Record the film, screen it at every site, and schedule events around shifts. Gallup finds{" "}
            <ExtLink href={URLS.gallup}>only 17% of on-site employees who cannot work remotely are engaged</ExtLink>, the lowest of any work location group.
          </p>

          <h3 className={H3_CLS}>When is the best time to launch?</h3>
          <p className={P_CLS}>
            Pick a date with meaning to your organization and away from your busiest period.{" "}
            <ExtLink href={URLS.ita}>ITA Group</ExtLink> suggests Employee Appreciation Day or National Gratitude Month as launch hooks and warns against busy seasons. For Saudi organizations, build the calendar around Ramadan and Eid.
          </p>

          <h3 className={H3_CLS}>How do we measure whether it worked?</h3>
          <p className={P_CLS}>
            Check at 60, 120 and 365 days, following <ExtLink href={URLS.ita}>ITA Group</ExtLink>, and use surveys and interviews to see whether the message reached employees.
          </p>

          <h2 className={H2_CLS}>Next steps</h2>
          <ol className="mt-4 space-y-3 list-decimal ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink marker:font-bold">
            <li>
              Write down the goal of the program in one sentence and name the sponsor who will approve the film.
            </li>
            <li>Fix a launch date and count back 12 weeks using the timeline table.</li>
            <li>List the sites, shifts and remote groups the program must reach.</li>
            <li>
              Send Bookista the goal, headcount and date through its{" "}
              <IntLink href="/request-a-project?lang=en">Riyadh, Al Khobar or Jeddah offices</IntLink>, and request a scope and schedule for one film and one live event.
            </li>
          </ol>
        </div>
      </article>
    </ArticleLayout>
  );
}