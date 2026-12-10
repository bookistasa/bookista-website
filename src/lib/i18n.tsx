import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

export type Lang = "en" | "ar";

type Dict = Record<string, string>;

const en: Dict = {
  // Nav
  nav_work: "Our Work",
  nav_services: "Services",
  nav_process: "How We Work",
  nav_contact: "Contact Us",
  nav_blog: "Blog",
  nav_cta: "Start a Project",
  nav_request: "Start a Project",
  // Request page
  req_back: "Back to home",
  req_kicker: "( Start a project )",
  req_h1_a: "Tell us about",
  req_h1_b: "your message.",
  req_h1_italic: "your message.",
  req_sub: "Share a few details and we will get back to you within one business day.",
  req_name: "Name",
  req_email: "Email",
  req_number: "Phone",
  req_company: "Company",
  req_job: "Job title",
  req_service: "Service",
  req_brief: "What message do you want to deliver, and to whom?",
  req_service_placeholder: "Select a service...",
  req_submit: "Send request",
  req_thanks_h: "Thanks, we got it.",
  req_thanks_p_a: "",
  req_err_name: "Name is required",
  req_err_email: "Invalid email",
  req_err_number: "Phone number is required",
  req_err_company: "Company is required",
  req_err_service: "Please select a service",
  req_err_brief: "Please tell us a little about your message",
  svc_opt_1: "Internal campaign",
  svc_opt_2: "Company culture initiatives",
  svc_opt_3: "Leadership or corporate film",
  svc_opt_4: "New joiner experience",
  svc_opt_5: "Employee event",
  svc_opt_6: "Internal podcast",
  svc_opt_7: "Recognition campaign",
  svc_opt_8: "Change communication",
  svc_opt_9: "Something else",
  // Hero
  hero_kicker: "A Saudi creative agency specialising in internal communications and corporate culture",
  hero_line1: "Internal communications,",
  hero_bold: "with impact.",
  hero_cta1: "Let's Talk",
  hero_cta2: "See Our Work",
  hero_sub: "We turn your company's messages to employees into creative ideas they look forward to, from campaigns and films to events and employee experiences.",
  // Clients
  clients_trusted: "We've worked with",
  // About + process
  process_kicker: "( About Bookista )",
  process_h_1: "Your people deserve",
  process_brief: "the same creativity.",
  process_body: "Employees live the company's identity and culture every day. That's why we believe internal communications deserve the same creative attention as customer campaigns. We understand what the company wants to tell its people, turn it into an idea, and deliver it from start to finish.",
  process_steps_kicker: "( How We Work )",
  step1_title: "We understand the message",
  step1_body: "What do you want employees to know? We start from the goal, not the format.",
  step2_title: "We shape the idea",
  step2_body: "We turn the goal into a creative idea that fits the employees and the company culture.",
  step3_title: "We make it",
  step3_body: "Our team runs the full production: writing, filming, design, motion and events.",
  step4_title: "We measure the impact",
  step4_body: "We use surveys and interviews to measure how the message reaches employees and its impact on company culture.",
  // Work
  work_kicker: "( Our Work )",
  work_h_1: "Cultures",
  work_h_2: "we have impacted.",
  work_sub: "Internal communications projects we've delivered with Saudi companies.",
  case_challenge: "The challenge",
  case_idea: "The idea",
  case_execution: "The execution",
  case_scope: "Scope",
  case_open: "View case",
  case_close: "Close",
  w_stc_title: "Coffee Break Podcast",
  w_stc_line: "An internal podcast that brings stc employees closer to each other and to the company's stories.",
  w_stc_ch: "Keeping thousands of employees connected to important company updates without adding another memo to their inbox.",
  w_stc_idea: "A relaxed, recurring podcast where leaders and colleagues talk over coffee about what is happening across the company.",
  w_stc_ex: "Format, scripting, studio and outdoor filming, editing and episode rollout across internal channels.",
  w_dzrt_title: "Inside the Factory",
  w_dzrt_line: "An onboarding film that walks new joiners in Riyadh through the Jeddah factory, step by step.",
  w_dzrt_ch: "New joiners in Riyadh needed to understand the Jeddah factory without repeated travel.",
  w_dzrt_idea: "A guided journey through the factory floor, so every new joiner sees the same story the same way.",
  w_dzrt_ex: "Concept, script, on-site filming at the factory, editing, motion graphics, Arabic voice-over and English subtitles.",
  w_savvy_title: "The Leadership Film",
  w_savvy_line: "Savvy Games Group's journey from founding to today in a two-minute film made for the group's leaders.",
  w_savvy_ch: "Bringing the group's achievements and ambitions together in one story for a leadership gathering.",
  w_savvy_idea: "A short documentary that tells one clear story of where Savvy Games Group started and where it is heading.",
  w_savvy_ex: "Story development, archive research, interviews, filming, editing and motion graphics.",
  w_badael_title: "An Ongoing Creative Partnership",
  w_badael_line: "From Ramadan iftar to Eid celebrations, an ongoing partnership since 2024.",
  w_badael_ch: "Keeping company culture visible all year, across many occasions and two cities.",
  w_badael_idea: "One creative team that knows Badael's culture and covers every moment that matters to its people.",
  w_badael_ex: "Event coverage, photography, films and content for internal occasions in Riyadh and Jeddah.",
  w_badael_s1: "Events",
  w_badael_s2: "Years of partnership",
  w_badael_s3: "Riyadh and Jeddah",
  w_hack_title: "Employee Hackathon",
  w_hack_line: "Badael employees built and presented new ideas with Google Cloud in a single day.",
  w_hack_ch: "Giving employees a real chance to innovate and be recognised for it.",
  w_hack_idea: "A one-day internal hackathon with Google Cloud, built around teamwork and visible results.",
  w_hack_ex: "Event identity, filming, photography and a recap film celebrating the winning teams.",
  w_boston_title: "Product Journey Film",
  w_boston_line: "A shared content library that explains Boston Oncology's products, people and capabilities.",
  w_boston_ch: "Teams were explaining the company's products and capabilities in different ways.",
  w_boston_idea: "One story and one content library that every team can use for years.",
  w_boston_ex: "Filming inside the facility, interviews, editing and a library of ready-to-use content.",
  // Stats
  stat_partnerships_value: "15",
  stat_partnerships: "Strategic partnerships",
  stat_projects: "Completed projects",
  stat_years: "Building Bookista",
  yrs: " Years",
  // Services
  svc_kicker: "( What We Do )",
  svc_we_create: "Everything internal communications needs...",
  svc_creative_idea: "with a creative idea.",
  svc_1: "Creative internal campaigns",
  svc_2: "Company culture initiatives",
  svc_3: "Leadership and corporate films",
  svc_4: "New joiner experiences",
  svc_5: "Employee events and occasions",
  svc_6: "Podcasts and internal stories",
  svc_7: "Recognition and achievement campaigns",
  svc_8: "Change communication",
  svc_9: "Motion graphics and visual content",
  // Contact
  contact_kicker: "( Let's Talk )",
  contact_h1: "Got a message",
  contact_h2: "for your people?",
  contact_locations: "Our locations",
  contact_city: "Riyadh (headquarters)",
  contact_riyadh_address: "King Salman bin Abdulaziz Road, Al Narjis district.",
  contact_jeddah: "Jeddah branch",
  contact_jeddah_address: "Prince Sultan Road, Al Zahra district.",
  contact_khobar: "Al Khobar branch",
  contact_khobar_address: "Prince Turki Street, Al Corniche district.",
  contact_global: "From Saudi Arabia to the world.",
  contact_tagline: "A Saudi creative agency specialising in internal communications and corporate culture",
  contact_rights: "© 2026 Bookista. All rights reserved.",
  contact_btn: "Let's Talk.",
  privacy_footer: "Privacy Policy",
  blog_name: "Bookista Blog",
  footer_appreciation_guide: "Appreciation Programs Guide",
  svc_recognition_guide: "Read the planning guide",
  privacy_title: "Privacy Policy",
  privacy_last_updated: "Last Updated: November 26, 2026",
  privacy_back_home: "Back to home",
  privacy_home: "Home",
  // Quick contact
  qc_cta: "Get in touch",
  qc_h1: "How can we help?",
  qc_sub: "Pick the fastest path - we usually reply the same day.",
  qc_opt1_num: "Option 1",
  qc_opt1_title: "Chat on WhatsApp",
  qc_opt1_sub: "Fast replies during business hours.",
  qc_opt2_num: "Option 2",
  qc_opt2_title: "Send us an email",
  qc_opt2_sub: "We usually reply within a few hours.",
  marquee: "Employees who engage|Messages that land|Culture that's lived|Values that are seen|Events that are remembered|Made in Riyadh",
};

const ar: Dict = {
  nav_work: "مشاريعنا",
  nav_services: "خدماتنا",
  nav_process: "كيف نشتغل",
  nav_contact: "تواصل معنا",
  nav_blog: "المدونة",
  nav_cta: "ابدأ مشروع",
  nav_request: "ابدأ مشروع",
  req_back: "ارجع للرئيسية",
  req_kicker: "( ابدأ مشروع )",
  req_h1_a: "علّمنا عن",
  req_h1_b: "رسالتك.",
  req_h1_italic: "رسالتك.",
  req_sub: "عطنا شوي تفاصيل ونرجعلك خلال يوم عمل.",
  req_name: "الاسم",
  req_email: "الإيميل",
  req_number: "رقم الجوال",
  req_company: "الشركة",
  req_job: "المسمى الوظيفي",
  req_service: "الخدمة",
  req_brief: "وش الرسالة اللي تبي توصلها، ولمين؟",
  req_service_placeholder: "اختر خدمة...",
  req_submit: "أرسل الطلب",
  req_thanks_h: "تسلم، وصلنا طلبك.",
  req_thanks_p_a: "",
  req_err_name: "الاسم مطلوب",
  req_err_email: "الإيميل مو صحيح",
  req_err_number: "رقم الجوال مطلوب",
  req_err_company: "اسم الشركة مطلوب",
  req_err_service: "اختر خدمة",
  req_err_brief: "اكتب لنا شوي عن رسالتك",
  svc_opt_1: "حملة داخلية",
  svc_opt_2: "مبادرات تعزيز ثقافة الشركة",
  svc_opt_3: "فيلم قيادي أو مؤسسي",
  svc_opt_4: "تجربة الموظفين الجدد",
  svc_opt_5: "فعالية للموظفين",
  svc_opt_6: "بودكاست داخلي",
  svc_opt_7: "حملة تقدير",
  svc_opt_8: "التواصل وقت التغيير",
  svc_opt_9: "شي ثاني",

  hero_kicker: "وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية",
  hero_line1: "تواصل داخلي",
  hero_bold: "بأثر.",
  hero_cta1: "خلنا نسولف",
  hero_cta2: "شوف شغلنا",
  hero_sub: "نحوّل رسائل شركتك لموظفيها إلى أفكار إبداعية ينتظرونها، من الحملات والأفلام إلى الفعاليات وتجارب الموظفين.",

  clients_trusted: "اشتغلنا مع",

  process_kicker: "( عن بوكيستا )",
  process_h_1: "موظفينك يستاهلون",
  process_brief: "نفس الإبداع.",
  process_body: "الموظف يعيش هوية الشركة وثقافتها كل يوم. عشان كذا نؤمن إن التواصل الداخلي يستحق نفس الاهتمام الإبداعي اللي تاخذه حملات العملاء. نفهم وش تبي الشركة توصل لموظفيها، ونحوّله لفكرة وننفذها من البداية للنهاية.",
  process_steps_kicker: "( كيف نشتغل )",
  step1_title: "نفهم الرسالة",
  step1_body: "وش تبي الموظف يعرف؟ نبدأ من الهدف، مو من شكل المحتوى.",
  step2_title: "نطلع الفكرة",
  step2_body: "نحوّل الهدف لفكرة إبداعية تناسب الموظفين وثقافة الشركة.",
  step3_title: "ننفذها",
  step3_body: "فريقنا يدير الإنتاج كامل: كتابة، تصوير، تصميم، موشن، وفعاليات.",
  step4_title: "نقيس الأثر",
  step4_body: "نستخدم الاستبيانات والمقابلات لقياس وصول الرسالة للموظفين وأثرها على ثقافة الشركة.",

  work_kicker: "( مشاريعنا )",
  work_h_1: "ثقافات",
  work_h_2: "تركنا فيها أثر.",
  work_sub: "",
  case_challenge: "التحدي",
  case_idea: "الفكرة",
  case_execution: "التنفيذ",
  case_scope: "النطاق",
  case_open: "شوف المشروع",
  case_close: "إغلاق",
  w_stc_title: "بودكاست «استراحة قهوة»",
  w_stc_line: "بودكاست داخلي يقرّب موظفي stc من بعض ومن قصص الشركة.",
  w_stc_ch: "نبقي آلاف الموظفين على اطلاع بأهم تحديثات الشركة، بدون ما نضيف تعميم جديد لبريدهم.",
  w_stc_idea: "بودكاست داخلي متكرر بجلسة قهوة، يسولف فيه القادة والزملاء عن اللي يصير في الشركة.",
  w_stc_ex: "الفكرة والإعداد، التصوير في الاستوديو وخارجه، المونتاج، وإطلاق الحلقات في القنوات الداخلية.",
  w_dzrt_title: "جولة داخل المصنع",
  w_dzrt_line: "فيلم تعريفي ياخذ الموظف الجديد في الرياض داخل المصنع في جدة، خطوة بخطوة.",
  w_dzrt_ch: "الموظفين الجدد في الرياض يحتاجون يفهمون مصنع جدة بدون سفر متكرر.",
  w_dzrt_idea: "رحلة داخل المصنع خطوة بخطوة، عشان كل موظف جديد يشوف نفس القصة بنفس الطريقة.",
  w_dzrt_ex: "الفكرة، السيناريو، التصوير في المصنع، المونتاج، الموشن جرافيك، تعليق عربي وترجمة إنجليزية.",
  w_savvy_title: "فيلم القيادة",
  w_savvy_line: "رحلة Savvy Games Group من التأسيس إلى اليوم في فيلم مدته دقيقتين، صُمّم لقيادات المجموعة.",
  w_savvy_ch: "نجمع إنجازات المجموعة وطموحاتها في قصة وحدة لملتقى القيادات.",
  w_savvy_idea: "فيلم وثائقي قصير يحكي بوضوح من وين بدأت Savvy Games Group ووين رايحة.",
  w_savvy_ex: "بناء القصة، البحث في الأرشيف، المقابلات، التصوير، المونتاج، والموشن جرافيك.",
  w_badael_title: "شراكة إبداعية مستمرة",
  w_badael_line: "من إفطار رمضان إلى احتفالات العيد، شراكة مستمرة من 2024.",
  w_badael_ch: "نخلي ثقافة الشركة حاضرة طول السنة، في مناسبات كثيرة وبين مدينتين.",
  w_badael_idea: "فريق إبداعي واحد يعرف ثقافة بدائل ويغطي كل لحظة تهم موظفينها.",
  w_badael_ex: "تغطية الفعاليات، التصوير، الأفلام، والمحتوى للمناسبات الداخلية في الرياض وجدة.",
  w_badael_s1: "فعالية",
  w_badael_s2: "سنوات من الشراكة",
  w_badael_s3: "الرياض وجدة",
  w_hack_title: "هاكاثون الموظفين",
  w_hack_line: "موظفو بدائل بنوا أفكارًا جديدة وقدّموها مع Google Cloud في يوم واحد.",
  w_hack_ch: "نعطي الموظفين فرصة حقيقية يبتكرون وينشاف إنجازهم.",
  w_hack_idea: "هاكاثون داخلي ليوم واحد مع Google Cloud، مبني على العمل الجماعي ونتائج تنشاف.",
  w_hack_ex: "هوية الفعالية، التصوير، والفيلم الختامي اللي يحتفي بالفرق الفائزة.",
  w_boston_title: "فيلم رحلة المنتج",
  w_boston_line: "مكتبة محتوى مشتركة تشرح منتجات Boston Oncology وفريقها وقدراتها.",
  w_boston_ch: "كل فريق كان يشرح منتجات الشركة وقدراتها بطريقة مختلفة.",
  w_boston_idea: "قصة وحدة ومكتبة محتوى وحدة تستخدمها كل الفرق لسنوات.",
  w_boston_ex: "التصوير داخل المنشأة، المقابلات، المونتاج، ومكتبة محتوى جاهزة للاستخدام.",

  stat_partnerships_value: "15",
  stat_partnerships: "شراكة استراتيجية",
  stat_projects: "مشروع مكتمل",
  stat_years: "نبني بوكيستا",
  yrs: " سنوات",

  svc_kicker: "( وش نسوي؟ )",
  svc_we_create: "كل اللي يحتاجه التواصل الداخلي..",
  svc_creative_idea: "بفكرة إبداعية.",
  svc_1: "حملات داخلية إبداعية",
  svc_2: "مبادرات تعزيز ثقافة الشركة",
  svc_3: "أفلام قيادية ومؤسسية",
  svc_4: "تجارب الموظفين الجدد",
  svc_5: "فعاليات ومناسبات الموظفين",
  svc_6: "بودكاست وقصص داخلية",
  svc_7: "حملات التقدير والإنجازات",
  svc_8: "التواصل وقت التغيير",
  svc_9: "موشن جرافيك ومحتوى بصري",

  contact_kicker: "( خلنا نسولف )",
  contact_h1: "عندك رسالة تبي",
  contact_h2: "توصلها لموظفينك؟",
  contact_locations: "مواقعنا",
  contact_city: "الرياض (المقر الرئيسي)",
  contact_riyadh_address: "طريق الملك سلمان بن عبدالعزيز، حي النرجس.",
  contact_jeddah: "فرع جدة",
  contact_jeddah_address: "طريق الأمير سلطان، حي الزهراء.",
  contact_khobar: "فرع الخبر",
  contact_khobar_address: "شارع الأمير تركي، حي الكورنيش.",
  contact_global: "من السعودية إلى العالم.",
  contact_tagline: "وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية",
  contact_rights: "© 2026 بوكيستا. جميع الحقوق محفوظة.",
  contact_btn: "خلنا نسولف.",
  privacy_footer: "سياسة الخصوصية",
  blog_name: "مدونة بوكيستا",
  footer_appreciation_guide: "دليل برامج تقدير الموظفين",
  svc_recognition_guide: "اقرأ دليل تخطيط الحملة",
  privacy_title: "سياسة الخصوصية",
  privacy_last_updated: "آخر تحديث: ٢٦ نوفمبر ٢٠٢٦",
  privacy_back_home: "ارجع للرئيسية",
  privacy_home: "الرئيسية",

  qc_cta: "كلّمنا",
  qc_h1: "كيف نقدر نساعدك؟",
  qc_sub: "اختر أسرع طريقة، وعادة نرد في نفس اليوم.",
  qc_opt1_num: "الخيار 1",
  qc_opt1_title: "كلّمنا على واتساب",
  qc_opt1_sub: "ردود سريعة في أوقات الدوام.",
  qc_opt2_num: "الخيار 2",
  qc_opt2_title: "أرسل لنا إيميل",
  qc_opt2_sub: "عادة نرد خلال ساعات.",
  marquee: "موظفين يتفاعلون|رسائل تنفهم|ثقافة تنعاش|قيم تنشاف|فعاليات تنذكر|صنع في الرياض",
};

const dicts: Record<Lang, Dict> = { en, ar };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: keyof typeof en) => string; dir: "ltr" | "rtl" };
const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { pathname, searchStr } = useRouterState({
    select: (s) => ({ pathname: s.location.pathname, searchStr: s.location.searchStr }),
  });
  const isEnglishRoute = pathname === "/en" || pathname.startsWith("/en/");
  const isArabicRoute = pathname === "/ar" || pathname.startsWith("/ar/");
  const queryLang = new URLSearchParams(searchStr).get("lang");
  const routeLang: Lang | null = isEnglishRoute
    ? "en"
    : isArabicRoute
      ? "ar"
      : queryLang === "en" || queryLang === "ar"
        ? queryLang
        : null;
  const [lang, setLangState] = useState<Lang>(routeLang ?? "ar");

  useEffect(() => {
    if (routeLang) {
      setLangState(routeLang);
      return;
    }
    try {
      const saved = localStorage.getItem("site_lang") as Lang | null;
      if (saved === "ar" || saved === "en") setLangState(saved);
    } catch {}
  }, [routeLang]);

  const effectiveLang: Lang = routeLang ?? lang;

  useEffect(() => {
    const dir = effectiveLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = effectiveLang;
    document.documentElement.dir = dir;
    if (isEnglishRoute || isArabicRoute) {
      return;
    }
    try { localStorage.setItem("site_lang", effectiveLang); } catch {}
  }, [effectiveLang, isEnglishRoute, isArabicRoute]);

  const setLang = (l: Lang) => setLangState(l);
  const t = (k: keyof typeof en) => dicts[effectiveLang][k] ?? en[k];
  const dir = effectiveLang === "ar" ? "rtl" : "ltr";

  return <LangContext.Provider value={{ lang: effectiveLang, setLang, t, dir }}>{children}</LangContext.Provider>;
}

export function useT() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useT must be used within LanguageProvider");
  return ctx;
}
