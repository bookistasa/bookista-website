import { motion } from "motion/react";
import { useT } from "@/lib/i18n";

export function Process() {
  const { t } = useT();
  const steps = [
    { n: "01", title: t("step1_title"), body: t("step1_body") },
    { n: "02", title: t("step2_title"), body: t("step2_body") },
    { n: "03", title: t("step3_title"), body: t("step3_body") },
    { n: "04", title: t("step4_title"), body: t("step4_body") },
  ];
  return (
    <section id="process" className="relative bg-white pt-16 md:pt-20 pb-12 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[9vw] md:text-[5.5vw]"
        >
          <span className="block font-light">{t("process_h_1")}</span>
          <span className="block text-pink">{t("process_brief")}</span>
        </motion.h2>
        <p className="mt-10 max-w-3xl text-lg md:text-2xl font-light text-ink/80 leading-relaxed">{t("process_body")}</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => {
            const grad = i === 0 || i === 2;
            return (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`rounded-brand-sm p-8 md:p-10 flex flex-col min-h-[380px] ${grad ? (i === 0 ? "bg-bloom" : "bg-depth") + " text-white" : "bg-pearl"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className={`font-display text-6xl leading-none ${grad ? "text-white" : "text-pink"}`} dir="ltr">
                  {s.n}
                </div>
              </div>
              <h3 className="font-display text-3xl mt-auto pt-10">{s.title}</h3>
              <p className={`text-base mt-4 leading-relaxed font-light ${grad ? "text-white/90" : "text-ink/70"}`}>{s.body}</p>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
