import { useT } from "@/lib/i18n";

export function Marquee() {
  const { t } = useT();
  const items = t("marquee").split("|");
  const Group = ({ ariaHidden = false }: { ariaHidden?: boolean }) => (
    <ul
      aria-hidden={ariaHidden}
      className="flex items-center gap-10 pr-10 shrink-0 m-0 p-0 list-none"
    >
      {items.map((t, i) => (
        <li key={i} className="flex items-center gap-10 font-display text-2xl md:text-4xl shrink-0">
          {t}
          <span className="text-white/70">+</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="bg-bloom text-white py-6 overflow-hidden border-y border-white/20">
      <div className="flex w-max animate-marquee whitespace-nowrap will-change-transform">
        <Group />
        <Group ariaHidden />
        <Group ariaHidden />
        <Group ariaHidden />
      </div>
    </section>
  );
}
