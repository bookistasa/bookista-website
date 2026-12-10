import { Link } from "@tanstack/react-router";
import { openContact } from "@/lib/contact";
import { motion } from "motion/react";
import logo from "@/assets/brand/logo-color.svg.asset.json";
import { useT } from "@/lib/i18n";

export function Contact() {
  const { t, lang } = useT();
  return (
    <section id="contact" className="relative overflow-hidden bg-haze text-ink pt-16 md:pt-20 pb-16 px-6 md:px-12">
      <div className="relative max-w-[1400px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[11vw] md:text-[6.5vw] leading-[0.95]"
        >
          {t("contact_h1")}<br />
          <span className="text-pink">{t("contact_h2")}</span>
        </motion.h2>

        <div className="mt-10">
          <button
            type="button"
            onClick={openContact}
            className="inline-flex items-center gap-3 bg-pink text-white rounded-full px-8 py-4 text-base font-bold hover:bg-white hover:text-pink transition-colors"
          >
            {t("contact_btn")}
          </button>
        </div>


        <div className="mt-16 grid md:grid-cols-2 gap-10 items-end">
          <div>
            <a
              href="mailto:info@bookista.sa"
              className="text-2xl md:text-3xl underline underline-offset-8 decoration-1 hover:decoration-2"
            >
              info@bookista.sa
            </a>
            <a href="tel:+966501838766" className="mt-4 block w-fit text-xl hover:underline" dir="ltr">+966 50 183 8766</a>
          </div>
          <div className="md:text-end">
            <h3 className="text-2xl font-bold">{t("contact_locations")}</h3>
            <div className="mt-6 space-y-6">
              <div>
                <h4 className="text-lg font-bold">{t("contact_city")}</h4>
                <p className="mt-2 text-base text-ink/80 leading-relaxed">{t("contact_riyadh_address")}</p>
              </div>
              <div>
                <h4 className="text-lg font-bold">{t("contact_khobar")}</h4>
                <p className="mt-2 text-base text-ink/80 leading-relaxed">{t("contact_khobar_address")}</p>
              </div>
              <div>
                <h4 className="text-lg font-bold">{t("contact_jeddah")}</h4>
                <p className="mt-2 text-base text-ink/80 leading-relaxed">{t("contact_jeddah_address")}</p>
              </div>
            </div>
            <p className="mt-6 text-lg font-medium">{t("contact_global")}</p>
          </div>
        </div>

        <footer className="mt-24 pt-8 border-t border-ink/20 flex flex-col gap-6 text-sm pb-20 md:pb-0">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 min-w-0">
              <img src={logo.url} alt="Bookista" className="h-8 md:h-10 w-auto" />
              <span className="text-ink/80 max-w-sm leading-relaxed">{t("contact_tagline")}</span>
            </div>
            <nav className="flex flex-wrap gap-8 text-ink/90">
              <a href="#work" className="hover:text-pink">{t("nav_work")}</a>
              <a href="#services" className="hover:text-pink">{t("nav_services")}</a>
              <a href="#process" className="hover:text-pink">{t("nav_process")}</a>
              <a href="#contact" className="hover:text-pink">{t("nav_contact")}</a>
              <Link to="/privacy-policy" className="hover:text-pink">{t("privacy_footer")}</Link>
            </nav>
            <div className="text-ink/80">{t("contact_rights")}</div>
          </div>
          <div className="pt-4 border-t border-ink/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink/75">
            <Link
              to={lang === "en" ? "/en/blog" : "/ar/blog"}
              className="font-semibold text-ink/85 hover:text-pink transition-colors"
            >
              {t("blog_name")}
            </Link>
            {lang === "en" ? (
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
        </footer>
      </div>
    </section>
  );
}
