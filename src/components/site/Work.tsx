import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";
import stcLogo from "@/assets/logos/stc.webp.asset.json";
import dzrtLogo from "@/assets/logos/dzrt-mark.webp.asset.json";
import savvyLogo from "@/assets/logos/savvy-mark.webp.asset.json";
import badaelLogo from "@/assets/logos/badael-mark.webp.asset.json";
import bostonLogo from "@/assets/logos/boston-oncology.webp.asset.json";
import stc2 from "@/assets/cases/p12-2.jpg.asset.json";
import stc3 from "@/assets/cases/p12-3.jpg.asset.json";
import stc4 from "@/assets/cases/p12-4.jpg.asset.json";
import stc5 from "@/assets/cases/p12-5.jpg.asset.json";
import dz2 from "@/assets/cases/p13-2.jpg.asset.json";
import dz3 from "@/assets/cases/p13-3.jpg.asset.json";
import dz4 from "@/assets/cases/p13-4.jpg.asset.json";
import dz5 from "@/assets/cases/p13-5.jpg.asset.json";
import hk3 from "@/assets/cases/p14-3.jpg.asset.json";
import hk4 from "@/assets/cases/p14-4.jpg.asset.json";
import hk5 from "@/assets/cases/p14-5.jpg.asset.json";
import hk6 from "@/assets/cases/p14-6.jpg.asset.json";
import bo3 from "@/assets/cases/p15-3.jpg.asset.json";
import bo4 from "@/assets/cases/p15-4.jpg.asset.json";
import bo5 from "@/assets/cases/p15-5.jpg.asset.json";
import bo6 from "@/assets/cases/p15-6.jpg.asset.json";
import sv2 from "@/assets/cases/p16-2.jpg.asset.json";
import sv3 from "@/assets/cases/p16-3.jpg.asset.json";
import sv4 from "@/assets/cases/p16-4.jpg.asset.json";
import sv5 from "@/assets/cases/p16-5.jpg.asset.json";
import bd2 from "@/assets/cases/p17-2.jpg.asset.json";
import bd3 from "@/assets/cases/p17-3.jpg.asset.json";
import bd4 from "@/assets/cases/p17-4.jpg.asset.json";
import bd5 from "@/assets/cases/p17-5.jpg.asset.json";

type Case = {
  id: string;
  client: string;
  logo: string;
  images: string[];
  stats?: { v: string; k: string }[];
};

const CASES: Case[] = [
  { id: "stc", client: "stc", logo: stcLogo.url, images: [stc2.url, stc3.url, stc4.url, stc5.url] },
  { id: "dzrt", client: "DZRT", logo: dzrtLogo.url, images: [dz2.url, dz3.url, dz4.url, dz5.url] },
  { id: "savvy", client: "Savvy Games Group", logo: savvyLogo.url, images: [sv2.url, sv3.url, sv4.url, sv5.url] },
  {
    id: "badael", client: "Badael", logo: badaelLogo.url, images: [bd2.url, bd3.url, bd4.url, bd5.url],
    stats: [{ v: "+20", k: "w_badael_s1" }, { v: "+2", k: "w_badael_s2" }, { v: "", k: "w_badael_s3" }],
  },
  { id: "hack", client: "Badael × Google Cloud", logo: badaelLogo.url, images: [hk4.url, hk3.url, hk5.url, hk6.url] },
  { id: "boston", client: "Boston Oncology", logo: bostonLogo.url, images: [bo3.url, bo4.url, bo5.url, bo6.url] },
];

export function Work() {
  const { t } = useT();
  const [open, setOpen] = useState<Case | null>(null);
  const k = (c: Case, f: string) => t(`w_${c.id}_${f}` as Parameters<typeof t>[0]);

  return (
    <section id="work" className="bg-white pt-4 md:pt-8 pb-24 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 items-end">
          <h2 className="font-display text-[10vw] md:text-[5.5vw]">
            <span className="block font-light">{t("work_h_1")}</span>
            <span className="block text-pink">{t("work_h_2")}</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
          {CASES.map((c, i) => (
            <motion.button
              type="button"
              key={c.id}
              id={`work-${c.id}`}
              onClick={() => setOpen(c)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group text-start block"
            >
              <div className="relative aspect-[4/3] rounded-[18.75%/25%] overflow-hidden bg-pearl">
                <img src={c.images[0]} alt={k(c, "title")} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
                <div className="absolute top-6 start-6 bg-white rounded-full px-4 py-2 shadow">
                  <img src={c.logo} alt={c.client} className="h-7 md:h-8 w-20 md:w-24 object-contain" />
                </div>
                <span className="absolute bottom-6 end-6 w-12 h-12 rounded-full bg-pink text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                  <ArrowUpRight size={22} />
                </span>
              </div>
              <div className="mt-6 px-2">
                <div className="text-sm font-medium text-purple">{c.client}</div>
                <h3 className="font-display text-3xl md:text-4xl mt-2 group-hover:text-pink transition-colors">{k(c, "title")}</h3>
                <p className="mt-3 text-base md:text-lg font-light text-ink/70 max-w-xl">{k(c, "line")}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-5xl w-[94vw] max-h-[90vh] overflow-y-auto rounded-brand-sm p-6 md:p-10 bg-white">
          {open && (
            <div className="text-start">
              <img src={open.logo} alt={open.client} className="h-10 w-28 object-contain object-[inline-start]" />
              <DialogTitle className="font-display text-3xl md:text-5xl mt-6">{k(open, "title")}</DialogTitle>
              <DialogDescription className="mt-3 text-lg font-light text-ink/70">{k(open, "line")}</DialogDescription>

              <div className="relative mt-8 aspect-[16/9] rounded-[14.0625%/25%] overflow-hidden">
                <img src={open.images[0]} alt="" className="absolute inset-0 w-full h-full object-cover" />
                {open.stats && (
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-ink/80 to-transparent grid grid-cols-3 gap-4 text-white">
                    {open.stats.map((s) => (
                      <div key={s.k}>
                        {s.v && <div className="font-display text-3xl md:text-5xl" dir="ltr" style={{ textAlign: "start" }}>{s.v}</div>}
                        <div className="text-sm md:text-base font-medium mt-1">{t(s.k as Parameters<typeof t>[0])}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-4">
                {open.images.slice(1).map((src) => (
                  <div key={src} className="aspect-[4/3] rounded-[18.75%/25%] overflow-hidden">
                    <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              <div className="mt-10 grid md:grid-cols-3 gap-8 border-t border-haze pt-8">
                {(["ch", "idea", "ex"] as const).map((f, idx) => (
                  <div key={f}>
                    <div className="text-sm font-bold text-pink">{t((["case_challenge", "case_idea", "case_execution"] as const)[idx])}</div>
                    <p className="mt-3 text-base leading-relaxed text-ink/80">{k(open, f)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
