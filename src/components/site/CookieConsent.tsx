import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useT } from "@/lib/i18n";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];

export function CookieConsent() {
  const { lang } = useT();
  const en = lang === "en";
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panel = useRef<HTMLElement | null>(null);

  const refresh = () => {
    const privacySignal = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    setGpc(privacySignal);
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");
  };

  useEffect(() => {
    let active = true;
    const update = () => {
      refresh();
      void needsAnswer(PURPOSES).then((needed) => {
        if (active) setOpen(needed);
      });
    };
    update();
    const unsubscribe = onConsentChange(update);
    return () => { active = false; unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!open || !panel.current) return;
    panel.current.focus({ preventScroll: true });
    const measure = () => {
      const height = (panel.current?.getBoundingClientRect().height ?? 0) + 32;
      document.documentElement.style.setProperty("--consent-panel-height", `${height}px`);
      document.body.style.paddingBottom = `${height}px`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(panel.current);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--consent-panel-height");
      document.body.style.paddingBottom = "";
    };
  }, [open, settings]);

  const save = (a: boolean, b: boolean) => {
    saveChoices({ analytics: a ? "granted" : "denied", advertising: b ? "granted" : "denied" });
    // Local audit evidence records choices and the notice version, not visitor identity.
    try {
      const previous: unknown = JSON.parse(localStorage.getItem("bookista_privacy_history") ?? "[]");
      const history = Array.isArray(previous) ? previous : [];
      localStorage.setItem("bookista_privacy_history", JSON.stringify([...history, {
        at: new Date().toISOString(), analytics: a && !gpc, advertising: b && !gpc,
        notice: "bookista-linkedin-2026-11-26", lang, gpc,
      }].slice(-30)));
    } catch { /* The consent module retains the choice in memory if storage is unavailable. */ }
    setOpen(false);
    setSettings(false);
  };

  return <>
    <div className="bg-pearl border-t border-border px-6 py-3 text-center">
      <Button variant="link" className="text-muted-foreground whitespace-normal rounded-full" onClick={() => { refresh(); setSettings(true); setOpen(true); }}>
        {en ? "Cookie settings" : "إعدادات ملفات الارتباط"}
      </Button>
    </div>
    {open && <section ref={panel} tabIndex={-1} aria-label={en ? "Privacy choices" : "خيارات الخصوصية"}
      className="fixed inset-x-3 bottom-4 z-[100] mx-auto max-h-[60dvh] max-w-xl overflow-y-auto rounded-brand-sm border border-border bg-pearl px-6 py-5 text-foreground shadow-[var(--shadow-consent)] outline-none md:inset-x-6 md:px-8 md:py-6">
      <div>
      <h2 className="text-xl font-semibold mb-3">{en ? "Your privacy choices" : "خيارات الخصوصية"}</h2>
      <p className="text-sm leading-relaxed mb-3">{en
        ? "We count visits without identifying you. If you accept analytics, we also measure clicks. Advertising cookies measure campaigns and help us reach relevant audiences."
        : "نحسب الزيارات دون تحديد هويتك. إذا وافقت على التحليلات، نقيس النقرات أيضًا. تقيس ملفات الارتباط الإعلانية الحملات وتساعدنا على الوصول إلى الجمهور المناسب."}</p>
      <Link to="/privacy-policy" search={{ lang }} className="text-sm text-pink underline underline-offset-4">{en ? "Privacy policy" : "سياسة الخصوصية"}</Link>
      {settings && <div className="mt-4 space-y-4">
        <div className="flex justify-between gap-4 text-sm"><span>{en ? "Necessary" : "ضرورية"}</span><span>{en ? "Always on" : "مفعّلة دائمًا"}</span></div>
        {gpc && <p className="text-sm text-muted-foreground">{en ? "Your browser's privacy signal applies. Optional tracking is disabled." : "تنطبق إشارة الخصوصية في متصفحك. التتبع الاختياري معطّل."}</p>}
        <label className="flex items-center justify-between gap-4 text-sm"><span>{en ? "Analytics" : "التحليلات"}</span><Switch aria-label="Analytics" checked={analytics && !gpc} onCheckedChange={setAnalytics} disabled={gpc} className="data-[state=unchecked]:bg-haze" /></label>
        <label className="flex items-center justify-between gap-4 text-sm"><span>{en ? "Advertising" : "الإعلانات"}</span><Switch aria-label="Advertising" checked={advertising && !gpc} onCheckedChange={setAdvertising} disabled={gpc} className="data-[state=unchecked]:bg-haze" /></label>
        <Button className="rounded-full w-full" onClick={() => save(analytics, advertising)}>{en ? "Save choices" : "حفظ الخيارات"}</Button>
      </div>}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button className="rounded-full w-full" disabled={gpc} onClick={() => save(true, true)}>{en ? "Accept all" : "قبول الكل"}</Button>
        <Button variant="link" className="rounded-full w-full text-foreground underline underline-offset-4" onClick={() => save(false, false)}>{en ? "Reject all" : "رفض الكل"}</Button>
      </div>
      {!settings && <Button variant="link" className="mt-2 rounded-full" onClick={() => { refresh(); setSettings(true); }}>{en ? "Cookie settings" : "إعدادات ملفات الارتباط"}</Button>}
      </div>
    </section>}
  </>;
}