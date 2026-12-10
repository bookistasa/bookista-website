import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/brand/logo-color.svg.asset.json";
import { Nav, type SwitchHref } from "@/components/site/Nav";
import { QuickContact } from "@/components/site/QuickContact";
import { useT, type Lang } from "@/lib/i18n";

type ArticleLayoutProps = {
  locale?: Lang;
  alternateHref?: SwitchHref;
  ctaHref?: string;
  /** Show a "back to the blog" link under the header (on blog posts) */
  showBlogBack?: boolean;
  children: ReactNode;
};

export function ArticleLayout({ locale, alternateHref, ctaHref, showBlogBack, children }: ArticleLayoutProps) {
  const { t, lang } = useT();
  const displayLang = locale ?? lang;
  const homeHref: "/" | "/en" = displayLang === "en" ? "/en" : "/";
  const sectionPrefix: "/" | "/en" = displayLang === "en" ? "/en" : "/";
  const servicesHash = displayLang === "en" ? "#what-we-make" : "#services";
  const blogHref: "/ar/blog" | "/en/blog" = displayLang === "en" ? "/en/blog" : "/ar/blog";

  return (
    <div
      lang={locale}
      dir={locale ? (locale === "ar" ? "rtl" : "ltr") : undefined}
      className="min-h-screen flex flex-col bg-white text-ink"
    >
      <Nav
        alwaysVisible
        homeHref={homeHref}
        sectionPrefix={sectionPrefix}
        activeLang={displayLang}
        switchToHref={alternateHref}
        ctaHref={ctaHref}
      />

      <main className="flex-1">
        {showBlogBack && (
          <div className="bg-pearl">
            <div className="max-w-[760px] mx-auto px-6 md:px-12 pt-8 -mb-4 md:-mb-8">
              <Link
                to={blogHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink/70 hover:text-pink transition-colors"
              >
                <span aria-hidden="true">{displayLang === "en" ? "←" : "→"}</span>
                {t("blog_name")}
              </Link>
            </div>
          </div>
        )}
        {children}
      </main>

      <footer className="bg-haze text-ink px-6 md:px-12 py-12 mt-16 border-t border-ink/15">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-6 text-sm pb-16 md:pb-0">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 min-w-0">
              <Link to={homeHref} aria-label="Bookista" className="shrink-0">
                <img src={logo.url} alt="Bookista" className="h-8 md:h-10 w-auto" />
              </Link>
              <span className="text-ink/80 max-w-sm leading-relaxed">{t("contact_tagline")}</span>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-6 md:gap-8 text-ink/90">
              <a href={`${sectionPrefix}#work`} className="hover:text-pink transition-colors">
                {t("nav_work")}
              </a>
              <a href={`${sectionPrefix}${servicesHash}`} className="hover:text-pink transition-colors">
                {t("nav_services")}
              </a>
              <a href={`${sectionPrefix}#process`} className="hover:text-pink transition-colors">
                {t("nav_process")}
              </a>
              <a href={`${sectionPrefix}#contact`} className="hover:text-pink transition-colors">
                {t("nav_contact")}
              </a>
              <Link to="/privacy-policy" className="hover:text-pink transition-colors">
                {t("privacy_footer")}
              </Link>
            </nav>
            <div className="text-ink/80">{t("contact_rights")}</div>
          </div>
          <div className="pt-4 border-t border-ink/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink/75">
            <Link to={blogHref} className="font-semibold text-ink/85 hover:text-pink transition-colors">
              {t("blog_name")}
            </Link>
            {displayLang === "en" ? (
              <Link
                to="/en/blog/employee-appreciation-programs-films-live-events"
                className="hover:text-pink transition-colors underline-offset-4 hover:underline"
              >
                Employee appreciation programs: films, live events and a 12-week launch timeline
              </Link>
            ) : (
              <Link
                to="/ar/blog/employee-appreciation-programs-films-live-events"
                className="hover:text-pink transition-colors underline-offset-4 hover:underline"
              >
                برامج تقدير الموظفين بالأفلام والفعاليات
              </Link>
            )}
          </div>
        </div>
      </footer>

      <QuickContact />
    </div>
  );
}