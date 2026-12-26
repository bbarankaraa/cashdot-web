"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { content, type Lang } from "@/config/content";
import { BackTapDemo } from "./BackTapDemo";
import { StoreButton } from "./Brand";
import { Mark } from "./Icons";
import { WordsReveal, ease, fadeUp } from "./Motion";

/** A fixed, made-up spread of spending, so server and browser draw the same dots. */
const field = Array.from({ length: 98 }, (_, i) => {
  const n = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  return n < 0.24 ? 0.12 : 0.22 + n * 0.72;
});

export function Hero({ lang }: { lang: Lang }) {
  const { hero, cta } = content[lang];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const rotateX = useTransform(p, [0, 1], [16, 0]);
  const y = useTransform(p, [0, 1], [40, 0]);

  return (
    <section className="hero container">
      <motion.div
        className="hero-logo"
        initial={{ opacity: 0, scale: 0.7, y: 20, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
      >
        <Mark className="mark-tapping" width={132} height={132} />
      </motion.div>
      <WordsReveal as="h1" text={hero.title} className="hero-title" />
      <motion.p className="hero-sub" {...fadeUp(0.35)}>{hero.sub}</motion.p>
      <motion.div className="hero-actions" {...fadeUp(0.5)}>
        <StoreButton lang={lang} />
        <a href="#back-tap" className="btn btn-ghost">{cta.how}</a>
        <span className="hero-note">{hero.note}</span>
      </motion.div>

      <div className="hero-stage" ref={ref}>
        <motion.div
          className="hero-frame"
          style={{ scale, rotateX, y }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease, delay: 0.6 }}
        >
          <div className="dot-field" aria-hidden>
            {field.map((size, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: size }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.5 + (i % 14) * 0.035 + Math.floor(i / 14) * 0.06 }}
              />
            ))}
          </div>
          <BackTapDemo lang={lang} />
        </motion.div>
      </div>
    </section>
  );
}
