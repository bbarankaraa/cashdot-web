"use client";

import { motion } from "framer-motion";
import { content, type Lang } from "@/config/content";
import { CheckIcon } from "./Icons";
import { Reveal, WordsReveal, ease } from "./Motion";

export function Pricing({ lang }: { lang: Lang }) {
  const { pricing } = content[lang];
  return (
    <section id="pricing" className="section container pricing">
      <WordsReveal text={pricing.title} className="section-title" />
      <p className="section-sub">{pricing.sub}</p>
      <div className="plans">
        {pricing.plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.1}>
            <motion.article className={`plan ${plan.tag ? "best" : ""}`} whileHover={{ y: -4 }} transition={{ duration: 0.3, ease }}>
              <h3>{plan.name} {plan.tag && <span className="pro">{plan.tag}</span>}</h3>
              <p className="price">{plan.price} {plan.period && <span>{plan.period}</span>}</p>
              <ul>{plan.features.map((f) => <li key={f}><CheckIcon width={15} height={15} />{f}</li>)}</ul>
            </motion.article>
          </Reveal>
        ))}
      </div>
      <p className="pricing-note">{pricing.note}</p>
    </section>
  );
}
