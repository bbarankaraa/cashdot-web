"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { content, languageInfo, languages, type Lang } from "@/config/content";
import { ease } from "./Motion";

const KEY = "language";

// Storage can be blocked by the browser; the site then simply forgets the choice.
const remember = (lang: Lang) => { try { localStorage.setItem(KEY, lang); } catch {} };
const remembered = () => { try { return localStorage.getItem(KEY) as Lang | null; } catch { return null; } };

export function LanguagePicker({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const current = languageInfo(lang);
  useEffect(() => {
    const close = (event: Event) => {
      const menu = ref.current;
      if (!menu?.open) return;
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !menu.contains(event.target as Node)) menu.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <details className="langs" ref={ref}>
      <summary aria-label={`${content[lang].languages}: ${current.name}`}>
        <span className="flag" aria-hidden>{current.flag}</span>
        {current.lang.toUpperCase()}
      </summary>
      <div className="langs-menu">
        {languages.map((l) => (
          <a key={l.lang} href={l.href} lang={l.lang} hrefLang={l.lang} aria-current={l.lang === lang ? "page" : undefined} onClick={() => remember(l.lang)}>
            <span className="flag" aria-hidden>{l.flag}</span>
            {l.name}
          </a>
        ))}
      </div>
    </details>
  );
}

const countries: Record<string, Exclude<Lang, "en">> = { TR: "tr", FR: "fr", MC: "fr" };
for (const c of ["DE", "AT", "LI"]) countries[c] = "de";
for (const c of ["ES", "MX", "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "GQ", "GT", "HN", "NI", "PA", "PE", "PR", "PY", "SV", "UY", "VE"]) countries[c] = "es";

const zones: Record<string, Exclude<Lang, "en">> = {
  "Europe/Istanbul": "tr", "Europe/Berlin": "de", "Europe/Vienna": "de", "Europe/Paris": "fr",
  "Europe/Madrid": "es", "Atlantic/Canary": "es", "America/Mexico_City": "es", "America/Bogota": "es", "America/Lima": "es", "America/Santiago": "es",
};

/**
 * The country comes from the host's connection data. When it is missing, the time zone stands in for it.
 * Anywhere else, such as Switzerland or Belgium, the browser's own language decides.
 */
async function suggested(): Promise<Lang> {
  let country: string | null = null;
  try { country = (await (await fetch("/api/country")).json()).country; } catch {}
  const local = country ? countries[country] : zones[Intl.DateTimeFormat().resolvedOptions().timeZone];
  if (local) return local;
  const own = navigator.language.slice(0, 2);
  return languages.find((l) => l.lang === own)?.lang ?? "en";
}

/** English is the default. Visitors from the other language areas are asked once, in their language. */
export function AskLanguage() {
  const [offer, setOffer] = useState<Lang | null>(null);
  const router = useRouter();

  useEffect(() => {
    const choice = remembered();
    if (choice) {
      const known = languages.find((l) => l.lang === choice);
      if (known && known.lang !== "en") router.replace(known.href);
      return;
    }
    let live = true;
    suggested().then((lang) => live && lang !== "en" && setOffer(lang));
    return () => { live = false; };
  }, [router]);

  const choose = (lang: Lang) => {
    remember(lang);
    setOffer(null);
    if (lang !== "en") router.push(languageInfo(lang).href);
  };

  return (
    <AnimatePresence>
      {offer && (
        <motion.section
          className="ask"
          lang={offer}
          aria-label={content[offer].languages}
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease, delay: 1.2 } }}
          exit={{ opacity: 0, y: 30, transition: { duration: 0.25 } }}
        >
          <span className="flag" aria-hidden>{languageInfo(offer).flag}</span>
          <p>{content[offer].ask.question}</p>
          <button className="btn btn-sm btn-ghost" lang="en" onClick={() => choose("en")}>English</button>
          <button className="btn btn-sm btn-primary" onClick={() => choose(offer)}>{content[offer].ask.yes}</button>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
