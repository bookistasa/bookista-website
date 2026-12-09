import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LanguageProvider } from "../lib/i18n";
import consentDefaults from "../lib/consent-defaults.js?raw";
import { CookieConsent } from "@/components/site/CookieConsent";
import { LinkedInTracking } from "@/components/site/LinkedInTracking";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "بوكيستا - التواصل الداخلي والثقافة المؤسسية" },
      {
        name: "description",
        content:
          "بوكيستا وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية. نحوّل رسائل الشركات لموظفيها إلى حملات وأفلام وتجارب وفعاليات.",
      },
      { name: "author", content: "Bookista" },
      { property: "og:site_name", content: "Bookista" },
      { property: "og:title", content: "بوكيستا - التواصل الداخلي والثقافة المؤسسية" },
      {
        property: "og:description",
        content:
          "بوكيستا وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية. نحوّل رسائل الشركات لموظفيها إلى حملات وأفلام وتجارب وفعاليات.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "بوكيستا - التواصل الداخلي والثقافة المؤسسية" },
      {
        name: "twitter:description",
        content:
          "بوكيستا وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية. نحوّل رسائل الشركات لموظفيها إلى حملات وأفلام وتجارب وفعاليات.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
    scripts: [
      { children: consentDefaults },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "Bookista",
              url: "https://bookista.sa",
              logo: "https://bookista.sa/__l5e/assets-v1/c96f2981-1a5c-4040-ab93-4f00b13a5557/bookista-share.jpg",
              email: "info@bookista.sa",
              address: { "@type": "PostalAddress", addressCountry: "SA" },
            },
            {
              "@type": "WebSite",
              name: "Bookista",
              url: "https://bookista.sa",
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const { pathname, searchStr } = useRouterState({
    select: (s) => ({ pathname: s.location.pathname, searchStr: s.location.searchStr }),
  });
  const queryLang = new URLSearchParams(searchStr).get("lang");
  const isEnglishRoute = pathname === "/en" || pathname.startsWith("/en/") || queryLang === "en";

  return (
    <html lang={isEnglishRoute ? "en" : "ar"} dir={isEnglishRoute ? "ltr" : "rtl"}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Outlet />
        <LinkedInTracking />
        <CookieConsent />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
