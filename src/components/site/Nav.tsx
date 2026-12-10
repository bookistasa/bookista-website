import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { openContact } from "@/lib/contact";
import logo from "@/assets/brand/logo-color.svg.asset.json";
import { useT, type Lang } from "@/lib/i18n";

export type SwitchHref =
  | "/ar/blog"
  | "/en/blog"
  | "/ar/blog/employee-recognition-campaigns"
  | "/en/blog/employee-recognition-campaigns"
  | "/ar/blog/employee-appreciation-programs-films-live-events"
  | "/en/blog/employee-appreciation-programs-films-live-events";

type NavProps = {
  alwaysVisible?: boolean;
  homeHref?: "/" | "/en";
  sectionPrefix?: "" | "/" | "/en";
  activeLang?: Lang;
  switchToHref?: SwitchHref;
  ctaHref?: string;
};

export function Nav({
  alwaysVisible = false,
  homeHref,
  sectionPrefix = "",
  activeLang,
  switchToHref,
  ctaHref,
}: NavProps = {}) {
  const [visible, setVisible] = useState(alwaysVisible);
  const { t, lang, setLang } = useT();
  const currentLang = activeLang ?? lang;

  useEffect(() => {
    if (alwaysVisible) {
      setVisible(true);
      return;
    }
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [alwaysVisible]);

  const servicesHash = sectionPrefix === "/en" ? "#what-we-make" : "#services";

  return (
    <header
      className={`${
        alwaysVisible
          ? "sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-haze"
          : `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
              visible
                ? "opacity-100 translate-y-0 pointer-events-auto bg-white/80 backdrop-blur-md"
                : "opacity-0 -translate-y-4 pointer-events-none"
            }`
      } px-6 md:px-10 py-4 flex items-center justify-between gap-6 md:gap-8 text-ink`}
    >
      {homeHref ? (
        <Link to={homeHref} className="flex items-center shrink-0" aria-label="Bookista">
          <img src={logo.url} alt="Bookista" className="h-8 md:h-10 w-auto" />
        </Link>
      ) : (
        <a href="#top" className="flex items-center shrink-0" aria-label="Bookista">
          <img src={logo.url} alt="Bookista" className="h-8 md:h-10 w-auto" />
        </a>
      )}

      <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href={`${sectionPrefix}#work`} className="hover:opacity-70 transition-opacity">{t("nav_work")}</a>
        <a href={`${sectionPrefix}${servicesHash}`} className="hover:opacity-70 transition-opacity">{t("nav_services")}</a>
        <a href={`${sectionPrefix}#process`} className="hover:opacity-70 transition-opacity">{t("nav_process")}</a>
        <a href={`${sectionPrefix}#contact`} className="hover:opacity-70 transition-opacity">{t("nav_contact")}</a>
        <Link to={currentLang === "en" ? "/en/blog" : "/ar/blog"} className="hover:opacity-70 transition-opacity">
          {t("nav_blog")}
        </Link>
      </nav>
      <div className="flex items-center gap-3">
        {switchToHref ? (
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border border-ink/40 rounded-full p-0.5 text-sm font-medium"
          >
            {currentLang === "ar" ? (
              <>
                <span aria-current="page" className="rounded-full bg-ink text-white px-2.5 py-1.5 leading-none">
                  AR
                </span>
                <Link
                  to={switchToHref}
                  hrefLang="en"
                  aria-label="Switch to English"
                  className="rounded-full px-2.5 py-1.5 leading-none text-ink hover:text-pink transition-colors"
                >
                  EN
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={switchToHref}
                  hrefLang="ar"
                  aria-label="التبديل إلى العربية"
                  className="rounded-full px-2.5 py-1.5 leading-none text-ink hover:text-pink transition-colors"
                >
                  AR
                </Link>
                <span aria-current="page" className="rounded-full bg-ink text-white px-2.5 py-1.5 leading-none">
                  EN
                </span>
              </>
            )}
          </div>
        ) : (
          <button
            onClick={() => setLang(currentLang === "en" ? "ar" : "en")}
            className="text-sm font-medium border border-ink/40 rounded-full px-3 py-2 hover:bg-ink hover:text-white transition-colors"
            aria-label="Toggle language"
          >
            {currentLang === "en" ? "AR" : "EN"}
          </button>
        )}
        {ctaHref ? (
          <a
            href={ctaHref}
            className="text-sm font-medium bg-ink text-white rounded-full px-4 py-2 hover:bg-pink transition-colors"
          >
            {t("nav_request")}
          </a>
        ) : (
          <button
            type="button"
            onClick={openContact}
            className="text-sm font-medium bg-ink text-white rounded-full px-4 py-2 hover:bg-pink transition-colors"
          >
            {t("nav_request")}
          </button>
        )}
      </div>
    </header>
  );
}
