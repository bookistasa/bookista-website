import { useEffect, useState } from "react";
import { OPEN_CONTACT_EVENT } from "@/lib/contact";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "966501838766";
const EMAIL_ADDRESS = "info@bookista.sa";

export function QuickContact() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener(OPEN_CONTACT_EVENT, h);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, h);
  }, []);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}`;
  const emailHref = `mailto:${EMAIL_ADDRESS}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className="fixed bottom-[calc(var(--consent-panel-height,0px)+1.5rem)] end-6 z-50 h-14 px-6 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg hover:bg-primary/90"
          aria-label={t("qc_cta")}
        >
          {t("qc_cta")}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display tracking-tight">{t("qc_h1")}</DialogTitle>
          <DialogDescription>{t("qc_sub")}</DialogDescription>
        </DialogHeader>
        <div className="mt-4 grid gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="group text-start rounded-2xl border border-black/10 hover:border-black transition-colors p-5 block"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm uppercase tracking-[0.2em] text-black/60">{t("qc_opt1_num")}</div>
                <div className="mt-1 text-lg font-medium">{t("qc_opt1_title")}</div>
                <div className="text-sm text-black/60 mt-1">{t("qc_opt1_sub")}</div>
              </div>
              <span aria-hidden className="text-2xl transition-transform group-hover:translate-x-1 rtl:rotate-180">→</span>
            </div>
          </a>

          <a
            href={emailHref}
            onClick={() => setOpen(false)}
            className="group text-start rounded-2xl border border-black/10 hover:border-black transition-colors p-5 block"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm uppercase tracking-[0.2em] text-black/60">{t("qc_opt2_num")}</div>
                <div className="mt-1 text-lg font-medium">{t("qc_opt2_title")}</div>
                <div className="text-sm text-black/60 mt-1">{t("qc_opt2_sub")}</div>
              </div>
              <span aria-hidden className="text-2xl transition-transform group-hover:translate-x-1 rtl:rotate-180">→</span>
            </div>
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
