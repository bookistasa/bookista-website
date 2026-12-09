import { useT } from "@/lib/i18n";

export function LangToggle() {
  const { lang, setLang } = useT();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "ar" : "en")}
      className="fixed top-4 right-4 z-[60] h-10 px-4 rounded-full bg-black/80 text-white text-xs uppercase tracking-[0.2em] backdrop-blur hover:bg-black transition-colors"
      aria-label="Toggle language"
    >
      {lang === "en" ? "العربية" : "English"}
    </button>
  );
}
