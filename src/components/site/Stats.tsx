import { useT } from "@/lib/i18n";

export function Stats() {
  const { t } = useT();
  const stats = [
    { v: "150", s: "+", label: t("stat_projects") },
    { v: "6", s: t("yrs"), label: t("stat_years") },
    { v: t("stat_partnerships_value"), s: "+", label: t("stat_partnerships") },
  ];
  return (
    <section id="stats" className="bg-pearl py-14 md:py-16 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">
        {stats.map((st, i) => (
          <div key={i} className="border-t border-haze pt-6">
            <div className="font-display text-ink text-6xl md:text-7xl leading-none">
              <span>{st.v}</span>{st.s}
            </div>
            <div className="mt-4 text-base md:text-lg font-medium leading-relaxed text-purple">{st.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
