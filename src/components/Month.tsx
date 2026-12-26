"use client";

import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { content, type Lang } from "@/config/content";
import { Reveal, ease } from "./Motion";
import { Clip } from "./Phone";

function Chip({ children }: { children: ReactNode }) {
  return (
    <motion.span
      className="chip"
      initial={{ opacity: 0, scale: 0.6, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.25 }}
    >
      {children}
    </motion.span>
  );
}

/** Coin area follows the amount, as it does in the app. */
function GrowingDot({ amounts }: { amounts: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const still = useReducedMotion();
  const [i, setI] = useState(1);
  useEffect(() => {
    if (!inView || still) return;
    const id = setInterval(() => setI((v) => (v + 1) % amounts.length), 1700);
    return () => clearInterval(id);
  }, [inView, still, amounts.length]);
  return (
    <div ref={ref} className="pill" aria-hidden>
      <span className="pill-coin">
        <motion.span animate={{ scale: [0.3, 0.55, 1][i] }} transition={{ type: "spring", stiffness: 260, damping: 14 }} />
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.strong key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, ease }}>
          {amounts[i]}
        </motion.strong>
      </AnimatePresence>
    </div>
  );
}

function CountUp({ to, format, label }: { to: number; format: (n: number) => string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => format(Math.round(n)));
  useEffect(() => {
    if (inView) animate(v, to, { duration: 1.6, ease });
  }, [inView, to, v]);
  return (
    <div ref={ref} className="pill" aria-hidden>
      <motion.strong>{text}</motion.strong>
      <span>{label}</span>
    </div>
  );
}

export function Month({ lang }: { lang: Lang }) {
  const { month } = content[lang];
  const { dots, where } = month;
  return (
    <section id="month" className="showcase container" aria-label={month.label}>
      <Reveal className="show-card copper">
        <h2 className="show-title">{dots.title[0]} <Chip>{dots.title[1]}</Chip></h2>
        <p className="show-text">{dots.text}</p>
        <GrowingDot amounts={dots.amounts} />
        <Clip lang={lang} name="calendar" label={dots.text} />
      </Reveal>
      <Reveal className="show-card light" delay={0.12}>
        <h2 className="show-title">{where.title[0]} <Chip>{where.title[1]}</Chip></h2>
        <p className="show-text">{where.text}</p>
        <CountUp to={25} format={where.percent} label={where.category} />
        <Clip lang={lang} name="insights" label={where.text} />
      </Reveal>
    </section>
  );
}
