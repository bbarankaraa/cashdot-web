"use client";

import { AnimatePresence, motion, useAnimationControls, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { content, type Lang } from "@/config/content";
import { CheckIcon, Mark } from "./Icons";
import { ease } from "./Motion";
import { Phone } from "./Phone";

// idle, tap, four questions, saved, result
const durations = [1300, 1100, 2100, 1900, 1900, 1900, 1500, 3200];
const TAP = 1, FIRST = 2, SAVED = 6, RESULT = 7;

function Typed({ text }: { text: string }) {
  return (
    <span className="typed" aria-hidden>
      {[...text].map((ch, i) => (
        <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.01, delay: 0.55 + i * 0.065 }}>
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function BackTapDemo({ lang }: { lang: Lang }) {
  const { hero, media } = content[lang];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const still = useReducedMotion();
  const [step, setStep] = useState(0);
  const body = useAnimationControls();
  const now = still ? RESULT : step;

  useEffect(() => {
    if (!inView || still) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step]);
    return () => clearTimeout(id);
  }, [inView, still, step]);

  useEffect(() => {
    if (now === TAP && !still) {
      body.start({ scale: [1, 0.972, 1, 0.972, 1], rotate: [0, -0.7, 0, 0.7, 0], transition: { duration: 0.62, times: [0, 0.16, 0.42, 0.6, 1] } });
    }
  }, [now, still, body]);

  const question = now >= FIRST && now < SAVED ? hero.questions[now - FIRST] : null;
  const card = (i: number) => {
    const item = hero.questions[i];
    const answered = now > FIRST + i;
    return (
      <div key={item.q} className={`q-card ${now === FIRST + i ? "active" : ""} ${answered ? "answered" : ""}`}>
        <span>{item.q}</span>
        <strong>{answered ? item.a : "\u00a0"}</strong>
      </div>
    );
  };

  return (
    <div className="demo" ref={ref} role="img" aria-label={hero.demo}>
      <div className="q-col" aria-hidden>{[0, 1].map(card)}</div>
      <div className="demo-phone" aria-hidden>
        {now === TAP && [0, 0.3].map((delay) => (
          <motion.span
            key={delay}
            className="tap-ring"
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: [0, 0.9, 0], scale: 1.5 }}
            transition={{ duration: 0.95, ease: "easeOut", delay }}
          />
        ))}
        <motion.div animate={body} className="demo-body">
          <Phone>
            <img src={`/media/${media}/add.jpg`} alt="" width={480} height={1044} />
            <motion.img
              src={`/media/${media}/calendar.jpg`}
              alt=""
              width={480}
              height={1044}
              className="demo-after"
              initial={false}
              animate={{ opacity: now >= SAVED ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            />
            <AnimatePresence>
              {(question || now === SAVED) && (
                <motion.div
                  className="banner"
                  initial={{ y: "-130%", scale: 0.9 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={{ y: "-130%", scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                >
                  <span className="banner-icon">{now === SAVED ? <CheckIcon width={16} height={16} /> : <Mark />}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={now}
                      className="banner-text"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease }}
                    >
                      <span>{question ? question.q : hero.saved}</span>
                      <strong>{question ? <Typed text={question.a} /> : hero.savedLine}</strong>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </Phone>
        </motion.div>
      </div>
      <div className="q-col" aria-hidden>{[2, 3].map(card)}</div>
    </div>
  );
}
