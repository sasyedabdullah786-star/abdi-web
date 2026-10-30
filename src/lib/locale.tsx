import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export const CURRENCIES = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
  GBP: { symbol: "£", rate: 0.79 },
  THB: { symbol: "฿", rate: 36.5 },
  AED: { symbol: "د.إ ", rate: 3.67 },
  INR: { symbol: "₹", rate: 83.2 },
  SGD: { symbol: "S$", rate: 1.35 },
} as const;
export type Currency = keyof typeof CURRENCIES;

export const LANGUAGES = {
  en: "English",
  ar: "العربية",
  th: "ไทย",
  zh: "中文",
  fr: "Français",
} as const;
export type Language = keyof typeof LANGUAGES;

type Ctx = {
  currency: Currency;
  language: Language;
  setCurrency: (c: Currency) => void;
  setLanguage: (l: Language) => void;
  formatPrice: (amount: number, sourceCurrency?: Currency | string | null) => string;
};

const LocaleCtx = createContext<Ctx | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD");
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const c = (typeof window !== "undefined" &&
      localStorage.getItem("currency")) as Currency | null;
    const l = (typeof window !== "undefined" &&
      localStorage.getItem("language")) as Language | null;
    if (c && c in CURRENCIES) setCurrencyState(c);
    if (l && l in LANGUAGES) setLanguageState(l);
  }, []);

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    localStorage.setItem("currency", c);
  };
  const setLanguage = (l: Language) => {
    setLanguageState(l);
    localStorage.setItem("language", l);
    if (typeof document !== "undefined") document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  };

  const formatPrice = (amount: number, sourceCurrency: Currency | string | null = "USD") => {
    const source =
      sourceCurrency && sourceCurrency in CURRENCIES
        ? CURRENCIES[sourceCurrency as Currency]
        : CURRENCIES.USD;
    const target = CURRENCIES[currency];
    const v = (amount / source.rate) * target.rate;
    const symbol = target.symbol;
    return `${symbol}${v.toLocaleString("en-US", { maximumFractionDigits: v < 10 ? 2 : 0 })}`;
  };

  return (
    <LocaleCtx.Provider value={{ currency, language, setCurrency, setLanguage, formatPrice }}>
      {children}
    </LocaleCtx.Provider>
  );
}

export function useLocale() {
  const v = useContext(LocaleCtx);
  if (!v) throw new Error("useLocale must be inside LocaleProvider");
  return v;
}
