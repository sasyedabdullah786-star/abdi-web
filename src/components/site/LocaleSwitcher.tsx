import { Globe } from "lucide-react";
import { CURRENCIES, LANGUAGES, useLocale, type Currency, type Language } from "@/lib/locale";

export function LocaleSwitcher() {
  const { currency, language, setCurrency, setLanguage } = useLocale();
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <Globe className="w-3.5 h-3.5 text-muted-foreground" />
      <select
        aria-label="Language"
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        className="bg-transparent border-none focus:outline-none text-foreground/80 hover:text-primary cursor-pointer pr-1"
      >
        {Object.entries(LANGUAGES).map(([k, v]) => (
          <option key={k} value={k} className="bg-background">
            {v}
          </option>
        ))}
      </select>
      <span className="text-border">|</span>
      <select
        aria-label="Currency"
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
        className="bg-transparent border-none focus:outline-none text-foreground/80 hover:text-primary cursor-pointer pr-1"
      >
        {Object.keys(CURRENCIES).map((c) => (
          <option key={c} value={c} className="bg-background">
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
