import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { openContact } from "@/lib/contact";
import team from "@/assets/brand/hero-team-cropped.webp.asset.json";
import logo from "@/assets/brand/logo-color.svg.asset.json";

export function Hero() {
  const { t } = useT();
  return (
    <section id="top">
      <div className="bg-pearl text-ink pt-20 md:pt-24 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto flex flex-col items-center text-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            src={logo.url}
            alt="Bookista"
            className="h-20 md:h-32 w-auto"
          />
          <div className="mt-8 rounded-full border border-ink/15 bg-white px-5 py-2 text-sm md:text-base font-medium text-ink">
            {t("hero_kicker")}
          </div>
          <img
            src={team.url}
            alt={t("hero_line1")}
            width={1178}
            height={999}
            fetchPriority="high"
            className="mt-6 -mb-px block w-full max-w-[720px] h-auto"
          />
        </div>
      </div>

      <div className="bg-depth text-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-[1000px] mx-auto flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[13vw] md:text-[6.5vw] leading-[1.05]"
          >
            <span className="block font-light">{t("hero_line1")}</span>
            <span className="block text-pink pb-2">{t("hero_bold")}</span>
          </motion.h1>
          <p className="mt-6 text-lg md:text-xl font-light leading-relaxed text-white/85 max-w-2xl">
            {t("hero_sub")}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={openContact}
              className="inline-flex items-center gap-3 bg-pink text-white rounded-full ps-6 pe-2 py-2 text-base font-bold hover:brightness-110 transition"
            >
              {t("hero_cta1")}
              <span className="w-10 h-10 rounded-full bg-white text-pink flex items-center justify-center rtl:rotate-180">
                <ArrowRight size={18} />
              </span>
            </button>
            <a
              href="#work"
              className="inline-flex items-center gap-3 border border-white/40 rounded-full px-6 py-3 text-base font-bold hover:bg-white hover:text-ink transition"
            >
              {t("hero_cta2")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
