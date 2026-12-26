"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { content, languageInfo, type Lang } from "@/config/content";
import { site } from "@/config/site";
import { Brand, StoreButton } from "./Brand";
import { LanguagePicker } from "./Language";
import { ease } from "./Motion";

export function Header({ lang }: { lang: Lang }) {
  const c = content[lang];
  return (
    <header className="header container">
      <Brand size={42} href={languageInfo(lang).href} />
      <nav className="nav" aria-label={c.menu}>
        {c.nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
      </nav>
      <LanguagePicker lang={lang} />
    </header>
  );
}

export function FloatingCta({ lang }: { lang: Lang }) {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(!!site.appStoreUrl && y > 620));
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="floating-cta"
          initial={{ opacity: 0, y: -12, scale: 0.92, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, scale: 0.92, filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease }}
        >
          <StoreButton lang={lang} small />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
