"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { content, type Lang } from "@/config/content";
import { site } from "@/config/site";
import { ArrowIcon, PlusIcon } from "./Icons";
import { Reveal, WordsReveal, ease } from "./Motion";

export function Faq({ lang }: { lang: Lang }) {
  const { faq } = content[lang];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section faq container">
      <div className="faq-side">
        <WordsReveal text={faq.title} className="section-title" />
        {site.contactUrl && <a href={site.contactUrl} className="text-link">{faq.contact} <ArrowIcon width={14} height={14} /></a>}
      </div>
      <Reveal>
        {faq.items.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="faq-item">
              <h3>
                <button className="faq-q" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`}>
                  <span>{f.q}</span>
                  <motion.span initial={false} animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3, ease }} className="faq-icon">
                    <PlusIcon width={18} height={18} />
                  </motion.span>
                </button>
              </h3>
              <motion.div
                id={`faq-${i}`}
                className="faq-a"
                initial={false}
                animate={isOpen ? { height: "auto", opacity: 1, visibility: "visible" } : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }}
                transition={{ duration: 0.35, ease }}
              >
                <p>{f.a}</p>
              </motion.div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
