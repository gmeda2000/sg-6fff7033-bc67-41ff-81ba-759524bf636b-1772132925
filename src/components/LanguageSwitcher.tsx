
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 border border-slate-300 rounded-lg overflow-hidden">
      <Button
        variant="ghost"
        size="sm"
        className={`px-3 py-1 rounded-none ${
          language === "it"
            ? "bg-amber-700 text-white hover:bg-amber-800 hover:text-white"
            : "text-slate-700 hover:bg-slate-100"
        }`}
        onClick={() => setLanguage("it")}
      >
        IT
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={`px-3 py-1 rounded-none ${
          language === "en"
            ? "bg-amber-700 text-white hover:bg-amber-800 hover:text-white"
            : "text-slate-700 hover:bg-slate-100"
        }`}
        onClick={() => setLanguage("en")}
      >
        EN
      </Button>
    </div>
  );
}
