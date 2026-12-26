"use client";

import { motion } from "framer-motion";
import { content, type ClipName, type Lang } from "@/config/content";
import { Reveal, WordsReveal, ease } from "./Motion";
import { Clip } from "./Phone";

export function Features({ lang }: { lang: Lang }) {
  const { features } = content[lang];
  const badge = <span className="pro">{features.pro}</span>;
  return (
    <section id="features" className="section container">
      <WordsReveal text={features.title} className="section-title" />
      <div className="bento-grid">
        {features.items.map((it, i) => (
          <Reveal key={it.clip} className={`bento-cell ${it.wide ? "wide" : ""}`} delay={(i % 2) * 0.1}>
            <motion.article className={`bento-card ${it.clip}`} whileHover={{ y: -4 }} transition={{ duration: 0.3, ease }}>
              <div className="bento-text">
                <h3>{it.title} {it.pro && badge}</h3>
                <p>{it.text}</p>
              </div>
              <div className={`bento-media ${it.align}`}>
                <Clip lang={lang} name={it.clip as ClipName} label={`${it.title} ${it.text}`} />
              </div>
            </motion.article>
          </Reveal>
        ))}
        {features.facts.map((f, i) => (
          <Reveal key={f.title} className="fact" delay={i * 0.1}>
            <h3>{f.title} {f.pro && badge}</h3>
            <p>{f.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
