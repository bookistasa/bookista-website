import { createFileRoute, redirect } from "@tanstack/react-router";
import feedbackCss from "../styles/feedback.css?url";
import { FeedbackForm } from "@/components/site/FeedbackForm";
import { parseScore } from "@/lib/feedback-schema";

const text = (v: unknown, max: number): string | undefined => {
  if (typeof v !== "string" && typeof v !== "number") return undefined;
  const s = String(v).trim().slice(0, max);
  return s || undefined;
};

export const Route = createFileRoute("/feedback")({
  validateSearch: (search: Record<string, unknown>) => ({
    project: text(search["project"], 200),
    client: text(search["client"], 200),
    score: parseScore(search["score"]) ?? undefined,
    lang: search["lang"] === "ar" ? ("ar" as const) : search["lang"] === "en" ? ("en" as const) : undefined,
  }),
  // This page opens in English unless the link asks for Arabic. Putting the language in the
  // URL lets the site's existing ?lang handling render it, so no shared setting changes.
  beforeLoad: ({ search }) => {
    if (!search.lang) {
      throw redirect({ to: "/feedback", search: { ...search, lang: "en" }, replace: true });
    }
  },
  head: () => ({
    meta: [
      { title: "Client feedback - Bookista" },
      { name: "description", content: "A two-minute feedback form for Bookista clients after a project wraps." },
      { property: "og:title", content: "Client feedback - Bookista" },
      { property: "og:description", content: "A two-minute feedback form for Bookista clients after a project wraps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "stylesheet", href: feedbackCss }],
  }),
  component: FeedbackPage,
});

function FeedbackPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <FeedbackForm
      project={search.project ?? ""}
      client={search.client ?? ""}
      initialScore={search.score ?? null}
      onLanguageChange={(lang) =>
        navigate({ search: (prev) => ({ ...prev, lang }), replace: true, resetScroll: false })
      }
    />
  );
}
