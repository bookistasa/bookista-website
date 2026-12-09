import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Mic, Sparkles, Square } from "lucide-react";
import logo from "@/assets/brand/logo-color.svg.asset.json";
import { useT } from "@/lib/i18n";
import { COMMENT_MAX, MAX_REFERRALS, canRefer, type QuotePermission } from "@/lib/feedback-schema";
import { polishFeedback, submitFeedback, transcribeFeedback } from "@/lib/feedback.functions";

const MAX_RECORDING_MS = 120_000;

const copy = {
  en: {
    toggle: "العربية",
    label: "Thank you for working with us",
    title: "How was your experience with Bookista?",
    projectLine: "Project:",
    time: "Takes about two minutes.",
    scoreQ: "How likely are you to recommend Bookista to a colleague looking for a creative agency?",
    scoreLow: "Not likely",
    scoreHigh: "Very likely",
    reactLow: "Thank you for being honest. Your words matter to us.",
    reactMid: "Good to hear. We want to reach a 10 with you.",
    reactHigh: "That means a lot to us. Thank you.",
    commentQ: "Tell us honestly, how did we do?",
    commentHint: "Type or just speak, in Arabic or English. Our assistant will tidy up your words before you send.",
    speak: "Tap to speak",
    recording: "Recording… tap to stop",
    transcribing: "Turning your voice into text…",
    polish: "Polish my words",
    polishing: "Polishing your words…",
    undo: "Undo",
    polished: "Polished. Edit it any way you like.",
    quoteQ: "Would you be happy for us to share your feedback?",
    quoteHint: "We'll always check with you before anything goes public.",
    quoteYes: "Yes, with my name",
    quoteAnon: "Yes, but without my name",
    quoteNo: "Keep it between us",
    name: "Name",
    jobTitle: "Job title",
    optional: "(optional)",
    upcomingQ: "Do you have any upcoming projects?",
    upcomingPlaceholder: "Tell us more about your upcoming project and how we can help.",
    upcomingExamples: "For example a campaign, an event, a film or video, graphic design, an annual report or internal content. (optional)",
    referQ: "Do you know someone who'd like our work at Bookista?",
    referHint: "Think of someone in internal comms, HR or culture, at your company or another.",
    company: "Company",
    contact: "Email or phone",
    mention: "You can mention my name when you reach out",
    addPerson: "Add another person",
    removePerson: "Remove",
    next: "Next",
    back: "Back",
    submit: "Send",
    sending: "Sending…",
    required: "This question is required",
    errSubmit: "We could not send your feedback. Please try again.",
    errMicUnsupported: "Recording is not available in this browser. Please type instead.",
    errMicDenied: "We could not use your microphone. Allow access, or type instead.",
    errEmpty: "We could not hear any words. Please try again, or type instead.",
    errBusy: "Our assistant is busy right now. Please try again in a moment.",
    errAi: "Our assistant is not available right now. You can still type and send.",
    doneH: "Your words reached us. Thank you, from the heart.",
    doneSign: "The Bookista team",
  },
  ar: {
    toggle: "English",
    label: "شكراً على ثقتكم",
    title: "كيف كانت تجربتكم مع بوكيستا؟",
    projectLine: "المشروع:",
    time: "",
    scoreQ: "لو زميلك يدوّر على وكالة إبداعية، كم احتمال ترشّح له بوكيستا؟",
    scoreLow: "مستبعد",
    scoreHigh: "أكيد",
    reactLow: "نقدّر صراحتك، وكلامك يهمّنا.",
    reactMid: "حلو، ونطمح نوصل للعشرة معكم.",
    reactHigh: "هذا يسعدنا كثير، شكراً لك.",
    commentQ: "قول لنا بصراحة، كيف كان شغلنا؟",
    commentHint: "اكتب أو تكلّم، بالعربي أو الإنجليزي، ومساعدنا يرتّب كلامك قبل ما ترسله.",
    speak: "اضغط وتكلّم",
    recording: "جاري التسجيل… اضغط للإيقاف",
    transcribing: "نحوّل صوتك لنص…",
    polish: "رتّب كلامي",
    polishing: "نرتّب كلامك…",
    undo: "رجّع كلامي الأصلي",
    polished: "رتّبنا كلامك. عدّله زي ما تحب.",
    quoteQ: "تسمح لنا نشارك رأيك؟",
    quoteHint: "وأكيد بنرجع لك قبل ما ننشر أي شي.",
    quoteYes: "أكيد، باسمي",
    quoteAnon: "أكيد، بس بدون اسمي",
    quoteNo: "خلّه بيننا",
    name: "الاسم",
    jobTitle: "المسمّى الوظيفي",
    optional: "(اختياري)",
    upcomingQ: "عندكم مشاريع جاية؟",
    upcomingPlaceholder: "قولوا لنا عن مشروعكم الجاي، وكيف نقدر نساعدكم.",
    upcomingExamples: "مثلاً حملة، فعالية، فيلم أو فيديو، تصاميم، تقرير سنوي أو محتوى داخلي. (اختياري)",
    referQ: "تعرف أحد ممكن يعجبه شغلنا في بوكيستا؟",
    referHint: "فكّر في أحد يشتغل في التواصل الداخلي أو الموارد البشرية أو الثقافة المؤسسية، في شركتك أو غيرها.",
    company: "الشركة",
    contact: "الإيميل أو الجوال",
    mention: "تقدروا تذكروا اسمي لما تتواصلوا معه",
    addPerson: "أضف شخص ثاني",
    removePerson: "حذف",
    next: "التالي",
    back: "رجوع",
    submit: "أرسل",
    sending: "جاري الإرسال…",
    required: "هذا السؤال مطلوب",
    errSubmit: "ما قدرنا نرسل ردّك. حاول مرة ثانية.",
    errMicUnsupported: "التسجيل ما يشتغل في هذا المتصفح. اكتب كلامك هنا.",
    errMicDenied: "ما قدرنا نستخدم المايك. اسمح لنا أو اكتب كلامك.",
    errEmpty: "ما سمعنا كلام واضح. جرّب مرة ثانية أو اكتب.",
    errBusy: "مساعدنا مشغول الحين. جرّب بعد شوي.",
    errAi: "مساعدنا مو متاح الحين. تقدر تكتب وترسل.",
    doneH: "وصلنا كلامك، شكراً من القلب.",
    doneSign: "فريق بوكيستا",
  },
} as const;

type Referral = { name: string; company: string; contact: string };
const emptyReferral = (): Referral => ({ name: "", company: "", contact: "" });
type RecState = "idle" | "recording" | "transcribing";
type StepId = "score" | "comment" | "share" | "upcoming" | "refer";

const inputCls =
  "w-full bg-transparent border-b border-ink/25 focus:border-pink outline-hidden py-3 text-base transition-colors";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple";
const pillCls = `fb-press rounded-full border px-6 py-3 text-base font-medium ${focusRing} disabled:opacity-50 disabled:cursor-not-allowed`;
const pillIdle = "border-ink/25 bg-background text-ink hover:border-ink";
const pillOn = "border-transparent bg-bloom text-primary-foreground";

// Fixed positions so the celebration looks the same on every device.
const CONFETTI = [4, 11, 18, 25, 31, 38, 44, 51, 57, 63, 70, 76, 82, 88, 94, 15, 48, 73];

export function FeedbackForm({
  project,
  client,
  initialScore,
  onLanguageChange,
}: {
  project: string;
  client: string;
  initialScore: number | null;
  onLanguageChange: (lang: "en" | "ar") => void;
}) {
  const { lang } = useT();
  const c = copy[lang];
  const rtl = lang === "ar";

  const transcribe = useServerFn(transcribeFeedback);
  const polish = useServerFn(polishFeedback);
  const submit = useServerFn(submitFeedback);

  const [stepIndex, setStepIndex] = useState(0);
  const [forward, setForward] = useState(true);
  const [score, setScore] = useState<number | null>(initialScore);
  const [comment, setComment] = useState("");
  const [beforePolish, setBeforePolish] = useState<string | null>(null);
  const [usedVoice, setUsedVoice] = useState(false);
  const [rec, setRec] = useState<RecState>("idle");
  const [polishing, setPolishing] = useState(false);
  const [flash, setFlash] = useState(0);
  const [helperError, setHelperError] = useState<string | null>(null);
  const [quote, setQuote] = useState<QuotePermission | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactTitle, setContactTitle] = useState("");
  const [upcoming, setUpcoming] = useState("");
  const [referrals, setReferrals] = useState<Referral[]>([emptyReferral()]);
  const [mayMention, setMayMention] = useState(false);
  const [showRequired, setShowRequired] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const movedRef = useRef(false);

  const steps: StepId[] = canRefer(score)
    ? ["score", "comment", "share", "upcoming", "refer"]
    : ["score", "comment", "share", "upcoming"];
  const index = Math.min(stepIndex, steps.length - 1);
  const step: StepId = steps[index] ?? "score";
  const isLast = index === steps.length - 1;

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      const r = recorderRef.current;
      if (r && r.state !== "inactive") {
        r.onstop = null;
        r.stop();
        r.stream.getTracks().forEach((t) => t.stop());
      }
    },
    [],
  );

  // Move focus to the new question so keyboard and screen-reader users follow the step change.
  useEffect(() => {
    if (!movedRef.current) return;
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step, sent]);

  const aiMessage = (reason: string) =>
    reason === "empty" ? c.errEmpty : reason === "busy" ? c.errBusy : c.errAi;

  const stopRecording = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const r = recorderRef.current;
    if (r && r.state !== "inactive") r.stop();
  };

  const startRecording = async () => {
    setHelperError(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setHelperError(c.errMicUnsupported);
      return;
    }
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setHelperError(c.errMicDenied);
      return;
    }
    const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((m) =>
      MediaRecorder.isTypeSupported(m),
    );
    const recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    recorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      recorderRef.current = null;
      const type = (recorder.mimeType || mime || "audio/webm").split(";")[0] ?? "audio/webm";
      const blob = new Blob(chunks, { type });
      if (blob.size === 0) {
        setRec("idle");
        setHelperError(c.errEmpty);
        return;
      }
      setRec("transcribing");
      try {
        const form = new FormData();
        form.append("audio", blob, type.includes("mp4") ? "speech.mp4" : "speech.webm");
        const result = await transcribe({ data: form });
        if (result.ok) {
          setComment((prev) => (prev.trim() ? `${prev.trim()} ${result.text}` : result.text).slice(0, COMMENT_MAX));
          setBeforePolish(null);
          setUsedVoice(true);
          setShowRequired(false);
        } else {
          setHelperError(aiMessage(result.reason));
        }
      } catch {
        setHelperError(c.errAi);
      } finally {
        setRec("idle");
      }
    };
    recorderRef.current = recorder;
    recorder.start();
    setRec("recording");
    timerRef.current = setTimeout(stopRecording, MAX_RECORDING_MS);
  };

  const onPolish = async () => {
    const original = comment.trim();
    if (!original) {
      setShowRequired(true);
      return;
    }
    setHelperError(null);
    setPolishing(true);
    try {
      const result = await polish({ data: { text: original } });
      if (result.ok) {
        // Keep the very first original if they polish more than once.
        setBeforePolish((prev) => prev ?? original);
        setComment(result.text.slice(0, COMMENT_MAX));
        setFlash((n) => n + 1);
      } else {
        setHelperError(aiMessage(result.reason));
      }
    } catch {
      setHelperError(c.errAi);
    } finally {
      setPolishing(false);
    }
  };

  const onUndo = () => {
    if (beforePolish === null) return;
    setComment(beforePolish);
    setBeforePolish(null);
  };

  const stepAnswered = (id: StepId) =>
    id === "score" ? score !== null : id === "comment" ? comment.trim() !== "" : id === "share" ? quote !== null : true;

  const go = (to: number, isForward: boolean) => {
    movedRef.current = true;
    setForward(isForward);
    setShowRequired(false);
    setStepIndex(to);
  };

  const send = async () => {
    const finalText = comment.trim();
    if (score === null || !finalText || !quote) return;
    setSubmitError(null);
    setSubmitting(true);
    try {
      const result = await submit({
        data: {
          project,
          clientCompany: client,
          score,
          commentOriginal: beforePolish ?? finalText,
          commentFinal: finalText,
          usedAiPolish: beforePolish !== null,
          usedVoice,
          quotePermission: quote,
          contactName,
          contactTitle,
          upcomingProjects: upcoming,
          referrals: canRefer(score) ? referrals : [],
          mayMentionName: mayMention,
          language: lang,
        },
      });
      if (!result.ok) throw new Error("not stored");
      movedRef.current = true;
      setSent(true);
    } catch {
      setSubmitError(c.errSubmit);
    } finally {
      setSubmitting(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || submitting) return;
    if (!stepAnswered(step)) {
      setShowRequired(true);
      return;
    }
    if (isLast) void send();
    else go(index + 1, true);
  };

  const updateReferral = (i: number, key: keyof Referral, value: string) =>
    setReferrals((list) => list.map((r, idx) => (idx === i ? { ...r, [key]: value } : r)));

  const busy = rec !== "idle" || polishing;
  const reaction = score === null ? "" : score >= 9 ? c.reactHigh : score >= 7 ? c.reactMid : c.reactLow;
  const progress = sent ? 100 : ((index + 1) / steps.length) * 100;
  const slide = { "--fb-x": `${(forward ? 1 : -1) * (rtl ? -1 : 1) * 28}px` } as React.CSSProperties;
  const questionCls = "font-display text-3xl leading-[1.15] outline-hidden sm:text-4xl";

  return (
    <div className="relative isolate flex min-h-dvh flex-col bg-pearl text-ink">
      <div className="fb-glow -z-10" data-warm={sent} aria-hidden />

      <div
        className="fixed inset-x-0 top-0 z-50 h-1.5 bg-haze"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div className="fb-progress h-full rounded-e-full bg-bloom" style={{ width: `${progress}%` }} />
      </div>

      <header className="mx-auto flex w-full max-w-[680px] items-center justify-between px-5 pt-7 md:px-8">
        <img src={logo.url} alt="Bookista" className="h-10 w-auto md:h-12" />
        <button
          type="button"
          onClick={() => onLanguageChange(lang === "en" ? "ar" : "en")}
          className={`fb-press rounded-full border border-ink/30 bg-background/70 px-4 py-2 text-sm hover:border-ink ${focusRing}`}
          aria-label="Toggle language"
        >
          {c.toggle}
        </button>
      </header>

      {sent ? (
        <main className="relative mx-auto flex w-full max-w-[680px] flex-1 flex-col items-center justify-center px-5 pb-[calc(var(--consent-panel-height,0px)+4rem)] text-center md:px-8" role="status">
          <div className="fb-confetti" aria-hidden>
            {CONFETTI.map((left, i) => (
              <i
                key={left}
                style={
                  {
                    insetInlineStart: `${left}%`,
                    animationDelay: `${(i % 6) * 0.12}s`,
                    "--fb-sway": `${((i % 5) - 2) * 26}px`,
                    "--fb-spin": `${360 + (i % 4) * 180}deg`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
          <div className="fb-pop">
            <h1 ref={headingRef} tabIndex={-1} className="font-display text-4xl leading-[1.15] outline-hidden sm:text-6xl">
              {c.doneH}
            </h1>
            <p className="mt-6 text-lg text-purple">{c.doneSign}</p>
          </div>
        </main>
      ) : (
        <form
          onSubmit={onSubmit}
          noValidate
          className="mx-auto flex w-full max-w-[680px] flex-1 flex-col px-5 pb-[calc(var(--consent-panel-height,0px)+2rem)] md:px-8"
        >
          <div key={step} className="fb-step flex flex-1 flex-col justify-center py-8" style={slide}>
            {step === "score" ? (
              <section className="text-center">
                <p className="text-sm font-bold text-purple">{c.label}</p>
                <h1 className="font-display mt-3 text-[11vw] leading-[1.05] sm:text-6xl">{c.title}</h1>
                {project ? (
                  <p className="mt-6 inline-flex max-w-full items-baseline gap-2 rounded-full border border-haze bg-background px-5 py-2.5 text-sm shadow-xs">
                    <span className="shrink-0 text-purple">{c.projectLine}</span>
                    <span className="truncate font-bold" dir="auto">{project}</span>
                  </p>
                ) : null}
                {c.time ? <p className="mt-3 text-sm text-muted-foreground">{c.time}</p> : null}

                <h2 ref={headingRef} tabIndex={-1} className="mt-10 text-xl font-bold leading-snug outline-hidden sm:text-2xl">
                  {c.scoreQ}
                </h2>
                <div role="radiogroup" aria-label={c.scoreQ} className="mx-auto mt-6 flex flex-wrap justify-center gap-2">
                  {Array.from({ length: 11 }, (_, n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={score === n}
                      onClick={() => {
                        setScore(n);
                        setShowRequired(false);
                      }}
                      className={`fb-chip h-12 w-12 rounded-full border text-lg font-bold ${focusRing} ${score === n ? pillOn : pillIdle}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <div className="mt-4 flex justify-between text-xs text-muted-foreground">
                  <span>0 = {c.scoreLow}</span>
                  <span>10 = {c.scoreHigh}</span>
                </div>
                <p className="mt-5 min-h-7 text-base font-medium text-purple" aria-live="polite">
                  {reaction ? <span key={reaction} className="fb-fade inline-block">{reaction}</span> : null}
                </p>
              </section>
            ) : null}

            {step === "comment" ? (
              <section>
                <h2 ref={headingRef} tabIndex={-1} className={questionCls}>{c.commentQ}</h2>
                <p className="mt-4 text-sm leading-relaxed text-purple">{c.commentHint}</p>
                <div
                  key={flash}
                  data-testid="comment-box"
                  className={`mt-6 rounded-brand-sm border border-haze bg-background p-5 md:p-7 ${polishing ? "fb-shimmer" : ""} ${flash > 0 && !polishing ? "fb-flash" : ""}`}
                >
                  <textarea
                    dir="auto"
                    className="min-h-[150px] w-full resize-none bg-transparent text-lg leading-relaxed outline-hidden"
                    rows={5}
                    maxLength={COMMENT_MAX}
                    value={comment}
                    aria-label={c.commentQ}
                    onChange={(e) => {
                      setComment(e.target.value);
                      if (e.target.value.trim()) setShowRequired(false);
                    }}
                    disabled={rec === "transcribing" || polishing}
                  />
                </div>
                <div className="mt-6 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={rec === "recording" ? stopRecording : startRecording}
                    disabled={rec === "transcribing" || polishing}
                    aria-pressed={rec === "recording"}
                    aria-label={rec === "recording" ? c.recording : c.speak}
                    data-recording={rec === "recording"}
                    className={`fb-mic fb-press flex h-20 w-20 items-center justify-center rounded-full bg-bloom text-primary-foreground shadow-lg disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
                  >
                    {rec === "recording" ? <Square size={24} fill="currentColor" /> : <Mic size={30} />}
                  </button>
                  <p className="min-h-6 text-center text-sm" aria-live="polite">
                    {helperError ? (
                      <span className="text-pink">{helperError}</span>
                    ) : rec === "recording" ? (
                      <span className="font-bold text-pink">{c.recording}</span>
                    ) : rec === "transcribing" ? (
                      c.transcribing
                    ) : polishing ? (
                      c.polishing
                    ) : beforePolish !== null ? (
                      <span className="text-muted-foreground">{c.polished}</span>
                    ) : (
                      c.speak
                    )}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                    <button
                      type="button"
                      onClick={onPolish}
                      disabled={busy || !comment.trim()}
                      className={`${pillCls} inline-flex items-center gap-2 border-purple bg-background text-purple enabled:hover:bg-purple enabled:hover:text-primary-foreground ${polishing ? "fb-shimmer" : ""}`}
                    >
                      <Sparkles size={16} />
                      {c.polish}
                    </button>
                    {beforePolish !== null && !polishing ? (
                      <button type="button" onClick={onUndo} className={`px-2 py-3 text-sm underline underline-offset-4 ${focusRing}`}>
                        {c.undo}
                      </button>
                    ) : null}
                  </div>
                </div>
              </section>
            ) : null}

            {step === "share" ? (
              <section>
                <h2 ref={headingRef} tabIndex={-1} className={questionCls}>{c.quoteQ}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.quoteHint}</p>
                <div role="radiogroup" aria-label={c.quoteQ} className="mt-8 flex flex-wrap gap-3">
                  {(
                    [
                      ["yes", c.quoteYes],
                      ["yes_anonymous", c.quoteAnon],
                      ["no", c.quoteNo],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={quote === value}
                      onClick={() => {
                        setQuote(value);
                        setShowRequired(false);
                      }}
                      className={`${pillCls} ${quote === value ? pillOn : pillIdle}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {quote === "yes" ? (
                  <div className="fb-fade mt-8 grid gap-6 rounded-brand-sm border border-haze bg-background p-6 sm:grid-cols-2 md:p-8">
                    <Field label={c.name} hint={c.optional}>
                      <input className={inputCls} value={contactName} maxLength={150} autoComplete="name" onChange={(e) => setContactName(e.target.value)} />
                    </Field>
                    <Field label={c.jobTitle} hint={c.optional}>
                      <input className={inputCls} value={contactTitle} maxLength={150} autoComplete="organization-title" onChange={(e) => setContactTitle(e.target.value)} />
                    </Field>
                  </div>
                ) : null}
              </section>
            ) : null}

            {step === "upcoming" ? (
              <section>
                <h2 ref={headingRef} tabIndex={-1} className={questionCls}>{c.upcomingQ}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.upcomingExamples}</p>
                <div className="mt-6 rounded-brand-sm border border-haze bg-background p-5 md:p-7">
                  <textarea
                    dir={upcoming ? "auto" : rtl ? "rtl" : "ltr"}
                    className="min-h-[130px] w-full resize-none bg-transparent text-lg leading-relaxed outline-hidden placeholder:text-muted-foreground"
                    rows={4}
                    maxLength={2000}
                    value={upcoming}
                    placeholder={c.upcomingPlaceholder}
                    aria-label={c.upcomingQ}
                    onChange={(e) => setUpcoming(e.target.value)}
                  />
                </div>
              </section>
            ) : null}

            {step === "refer" ? (
              <section>
                <h2 ref={headingRef} tabIndex={-1} className={questionCls}>{c.referQ}</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {c.referHint} {c.optional}
                </p>
                <div className="mt-6 grid gap-4">
                  {referrals.map((r, i) => (
                    <fieldset key={i} className="grid gap-5 rounded-brand-sm border border-haze bg-background p-6 md:p-8">
                      {referrals.length > 1 ? (
                        <legend className="sr-only">{i + 1}</legend>
                      ) : null}
                      {referrals.length > 1 ? (
                        <div className="flex items-center justify-between">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-bloom text-xs font-bold text-primary-foreground">{i + 1}</span>
                          {i > 0 ? (
                            <button
                              type="button"
                              className={`text-sm underline underline-offset-4 ${focusRing}`}
                              onClick={() => setReferrals((list) => list.filter((_, idx) => idx !== i))}
                            >
                              {c.removePerson}
                            </button>
                          ) : null}
                        </div>
                      ) : null}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label={c.name}>
                          <input className={inputCls} value={r.name} maxLength={120} onChange={(e) => updateReferral(i, "name", e.target.value)} />
                        </Field>
                        <Field label={c.company}>
                          <input className={inputCls} value={r.company} maxLength={150} onChange={(e) => updateReferral(i, "company", e.target.value)} />
                        </Field>
                      </div>
                      <Field label={c.contact}>
                        <input className={inputCls} dir="ltr" value={r.contact} maxLength={200} onChange={(e) => updateReferral(i, "contact", e.target.value)} />
                      </Field>
                    </fieldset>
                  ))}
                </div>
                {referrals.length < MAX_REFERRALS ? (
                  <button
                    type="button"
                    className={`${pillCls} ${pillIdle} mt-5 text-sm`}
                    onClick={() => setReferrals((list) => [...list, emptyReferral()])}
                  >
                    {c.addPerson}
                  </button>
                ) : null}
                <label className="mt-6 flex cursor-pointer items-start gap-3 text-base">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-6 w-6 shrink-0 accent-pink"
                    checked={mayMention}
                    onChange={(e) => setMayMention(e.target.checked)}
                  />
                  <span>{c.mention}</span>
                </label>
              </section>
            ) : null}

            <p className="mt-4 min-h-6 text-center text-sm font-medium text-pink" role="alert">
              {showRequired ? c.required : submitError}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4">
            {index > 0 ? (
              <button
                type="button"
                onClick={() => go(index - 1, false)}
                disabled={submitting || busy}
                className={`fb-press rounded-full px-4 py-4 text-base underline underline-offset-4 disabled:opacity-50 ${focusRing}`}
              >
                {c.back}
              </button>
            ) : (
              <span className="text-sm text-muted-foreground" dir="ltr">{`${index + 1} / ${steps.length}`}</span>
            )}
            <div className="flex items-center gap-4">
              {index > 0 ? (
                <span className="text-sm text-muted-foreground" dir="ltr">{`${index + 1} / ${steps.length}`}</span>
              ) : null}
              <button
                type="submit"
                disabled={submitting || busy}
                className={`fb-press min-w-36 rounded-full bg-bloom px-9 py-4 text-lg font-bold text-primary-foreground shadow-lg hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
              >
                {submitting ? c.sending : isLast ? c.submit : c.next}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-bold">
        {label}
        {hint ? <span className="ms-2 font-normal text-muted-foreground">{hint}</span> : null}
      </span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
