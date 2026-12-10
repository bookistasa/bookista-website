import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";

export function Services() {
  const { t, lang } = useT();
  const keys = ["svc_1", "svc_2", "svc_3", "svc_4", "svc_5", "svc_6", "svc_7", "svc_8"] as const;
  return (
    <section id="services" className="bg-depth text-white py-16 md:py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-display mt-6 text-[9vw] md:text-[5vw] max-w-5xl font-light">
          {t("svc_we_create")}<br />
          <strong className="font-bold">{t("svc_creative_idea")}</strong>
        </h2>
        <ul className="mt-16 grid md:grid-cols-2 gap-x-12 border-t border-white/15">
          {keys.map((k, i) => (
            <motion.li
              key={k}
              id={k === "svc_7" ? "recognition-campaigns" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="border-b border-white/15"
            >
              {k === "svc_7" ? (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-7 px-1">
                  <span className="text-sm md:text-base text-pink w-8 font-medium" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0 flex flex-wrap items-baseline justify-between gap-3">
                    <a href="#contact" className="font-display text-2xl md:text-3xl hover:text-pink transition-colors">
                      {t(k)}
                    </a>
                    <Link
                      to={lang === "en" ? "/en/blog/employee-recognition-campaigns" : "/ar/blog/employee-recognition-campaigns"}
                      className="text-sm font-medium text-white/80 underline underline-offset-4 hover:text-pink transition-colors"
                    >
                      {t("svc_recognition_guide")}
                    </Link>
                  </div>
                </div>
              ) : (
                <a href="#contact" className="group flex items-center gap-6 py-7 px-1">
                  <span className="text-sm md:text-base text-pink w-8 font-medium" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl md:text-3xl flex-1 group-hover:text-pink transition-colors">
                    {t(k)}
                  </span>
                </a>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
