import ithra from "@/assets/logos/ithra.webp.asset.json";
import stc from "@/assets/logos/stc.webp.asset.json";
import investSaudi from "@/assets/logos/invest-saudi.webp.asset.json";
import kfupm from "@/assets/logos/kfupm.webp.asset.json";
import dzrt from "@/assets/logos/dzrt-mark.webp.asset.json";
import badael from "@/assets/logos/badael-mark.webp.asset.json";
import savvy from "@/assets/logos/savvy-mark.webp.asset.json";
import boston from "@/assets/logos/boston-oncology.webp.asset.json";

const brands = [
  { name: "stc", src: stc.url },
  { name: "DZRT", src: dzrt.url },
  { name: "Badael", src: badael.url },
  { name: "Savvy Games Group", src: savvy.url },
  { name: "Boston Oncology", src: boston.url },
  { name: "Ithra by Aramco", src: ithra.url },
  { name: "Invest Saudi", src: investSaudi.url },
  { name: "KFUPM", src: kfupm.url },
];

export const clientLogoUrls = brands.map((b) => b.src);

import { useT } from "@/lib/i18n";

export function Clients() {
  const { t } = useT();
  return (
    <section id="clients" className="bg-haze py-12 px-6 md:px-12">
      <p className="text-center text-sm md:text-lg font-medium text-ink/70 mb-8">
        {t("clients_trusted")}
      </p>
      <ul className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-10 md:gap-x-16 md:gap-y-12 m-0 p-0 list-none">
        {brands.map((brand) => (
          <li key={brand.name} className="flex h-16 w-28 md:h-20 md:w-36 items-center justify-center shrink-0">
            <img
              src={brand.src}
              alt={brand.name}
              loading="eager"
              decoding="async"
              width={144}
              height={56}
              className="h-12 md:h-14 w-28 md:w-36 object-contain"
            />
          </li>
        ))}
      </ul>
    </section>
  );

}
