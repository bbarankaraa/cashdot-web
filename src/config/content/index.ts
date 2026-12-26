import { de } from "./de";
import { en, type Content } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { tr } from "./tr";

export type { Content };
export type Lang = "en" | "tr" | "de" | "es" | "fr";
export type ClipName = "add" | "calendar" | "insights" | "budget" | "search" | "dark";

export const content: Record<Lang, Content> = { en, tr, de, es, fr };

/** English lives at "/" and is the default. */
export const languages: { lang: Lang; flag: string; name: string; href: string }[] = [
  { lang: "en", flag: "🇺🇸", name: "English", href: "/" },
  { lang: "tr", flag: "🇹🇷", name: "Türkçe", href: "/tr" },
  { lang: "de", flag: "🇩🇪", name: "Deutsch", href: "/de" },
  { lang: "es", flag: "🇪🇸", name: "Español", href: "/es" },
  { lang: "fr", flag: "🇫🇷", name: "Français", href: "/fr" },
];

export const languageInfo = (lang: Lang) => languages.find((l) => l.lang === lang)!;
