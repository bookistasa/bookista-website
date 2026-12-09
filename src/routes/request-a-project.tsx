import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/brand/logo-color.svg.asset.json";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/request-a-project")({
  head: () => ({
    meta: [
      { title: "ابدأ مشروع - بوكيستا | Start a Project - Bookista" },
      { name: "description", content: "علّمنا عن رسالتك ونرجعلك خلال يوم عمل. Tell us about your message and we will get back to you within one business day." },
      { property: "og:title", content: "ابدأ مشروع - بوكيستا | Start a Project - Bookista" },
      { property: "og:description", content: "علّمنا عن رسالتك ونرجعلك خلال يوم عمل. Tell us about your message and we will get back to you within one business day." },
      { property: "og:url", content: "https://bookista.sa/request-a-project" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://bookista.sa/request-a-project" }],
  }),
  component: RequestAProjectPage,
});

const SERVICE_KEYS = [
  "svc_opt_1",
  "svc_opt_2",
  "svc_opt_3",
  "svc_opt_4",
  "svc_opt_5",
  "svc_opt_6",
  "svc_opt_7",
  "svc_opt_8",
  "svc_opt_9",
] as const;


const makeSchema = (t: (k: string) => string) => z.object({
  name: z.string().trim().min(1, t("req_err_name")).max(100),
  email: z.string().trim().email(t("req_err_email")).max(255),
  number: z.string().trim().min(5, t("req_err_number")).max(30),
  company: z.string().trim().min(1, t("req_err_company")).max(150),
  jobTitle: z.string().trim().max(150),
  service: z.string().min(1, t("req_err_service")),
  brief: z.string().trim().min(1, t("req_err_brief")).max(5000),
});

function RequestAProjectPage() {
  const { t, lang, setLang } = useT();
  const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    company: "",
    jobTitle: "",
    service: "",
    brief: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = makeSchema(t as (k: string) => string).safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[issue.path[0] as string] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setSubmitting(true);
    try {
      const r = await fetch("/api/public/project-request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.success) {
        throw new Error(data.error || "Failed to send");
      }
      setSent(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to send");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = "w-full bg-transparent border-b border-ink/25 focus:border-[color:var(--pink)] outline-none py-3 text-base transition-colors";

  return (
    <div className="min-h-screen bg-pearl text-ink relative overflow-hidden">
      {/* Branded decorative blocks - mirror Hero */}
      <div aria-hidden className="absolute -top-24 ltr:-right-24 rtl:-left-24 w-[45vw] max-w-[520px] aspect-square rounded-[25%] bg-bloom opacity-90 pointer-events-none" />

      <header className="relative z-40 px-6 md:px-10 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="Bookista">
          <img src={logo.url} alt="Bookista" className="h-8 md:h-10 w-auto" />
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="text-xs border border-ink/40 rounded-full px-3 py-2 hover:bg-ink hover:text-white transition-colors"
            aria-label="Toggle language"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>
          <Link
            to="/"
            className="text-xs border border-ink/40 rounded-full px-4 py-2 hover:bg-ink hover:text-white transition-colors"
          >
            {t("req_back")}
          </Link>
        </div>
      </header>

      <main className="relative z-10 max-w-[900px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-24">

        <h1 className="font-display mt-6 text-[13vw] md:text-[7vw] leading-[0.95]">
          <span className="block font-light">{t("req_h1_a")}</span>
          <span className="block">
            <span className="text-pink">{t("req_h1_italic")}</span>
          </span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-ink/70 max-w-xl">
          {t("req_sub")}
        </p>

        {sent ? (
          <div className="mt-14 rounded-brand-sm p-8 md:p-10 bg-bloom text-white">
            <div className="font-display text-4xl md:text-5xl">{t("req_thanks_h")}</div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-14 rounded-brand-sm border border-haze bg-white p-6 md:p-10 grid gap-8 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)]" noValidate>
            <Field label={t("req_name")} error={errors.name}>
              <input className={inputCls} value={form.name} onChange={update("name")} autoComplete="name" required />
            </Field>
            <div className="grid md:grid-cols-2 gap-8">
              <Field label={t("req_email")} error={errors.email}>
                <input type="email" className={inputCls} value={form.email} onChange={update("email")} autoComplete="email" required dir="ltr" />
              </Field>
              <Field label={t("req_number")} error={errors.number}>
                <input type="tel" className={inputCls} value={form.number} onChange={update("number")} autoComplete="tel" required dir="ltr" />
              </Field>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Field label={t("req_company")} error={errors.company}>
                <input className={inputCls} value={form.company} onChange={update("company")} autoComplete="organization" required />
              </Field>
              <Field label={t("req_job")} error={errors.jobTitle}>
                <input className={inputCls} value={form.jobTitle} onChange={update("jobTitle")} autoComplete="organization-title" />
              </Field>
            </div>
            <Field label={t("req_service")} error={errors.service}>
              <select className={`${inputCls} appearance-none`} value={form.service} onChange={update("service")} required>
                <option value="">{t("req_service_placeholder")}</option>
                {SERVICE_KEYS.map((k) => (
                  <option key={k} value={t(k)}>{t(k)}</option>
                ))}
              </select>
            </Field>
            <Field label={t("req_brief")} error={errors.brief}>
              <textarea className={`${inputCls} resize-none min-h-[140px] py-3`} rows={5} value={form.brief} onChange={update("brief")} required />
            </Field>

            <div className="pt-2 flex flex-col gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex items-center gap-3 bg-[color:var(--pink)] text-white rounded-full ps-6 pe-2 py-2 text-sm hover:brightness-110 transition disabled:opacity-60 disabled:cursor-not-allowed self-start"
              >
                {submitting ? "…" : t("req_submit")}
                <span className="w-10 h-10 rounded-full bg-white text-[color:var(--pink)] flex items-center justify-center group-hover:translate-x-1 transition-transform rtl:rotate-180">
                  <ArrowRight size={18} />
                </span>
              </button>
              {submitError && (
                <span className="text-xs text-[color:var(--pink)]">{submitError}</span>
              )}
            </div>
          </form>
        )}
      </main>
    </div>
  );
}


function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold text-ink">{label}</span>
      <div className="mt-1">{children}</div>
      {error && <span className="mt-1 block text-xs text-[color:var(--pink)]">{error}</span>}
    </label>
  );
}
