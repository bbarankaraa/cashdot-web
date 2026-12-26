import { content, type Lang } from "@/config/content";
import { Reveal, WordsReveal } from "./Motion";

export function Setup({ lang }: { lang: Lang }) {
  const { setup } = content[lang];
  return (
    <section id="back-tap" className="section container">
      <Reveal className="setup-card">
        <WordsReveal text={setup.title} className="section-title" />
        <p className="setup-intro">{setup.intro}</p>
        <ol className="steps">
          {setup.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={0.15 + i * 0.12}>
                <span className="step-coin" aria-hidden>{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="setup-also">{setup.also}</p>
      </Reveal>
    </section>
  );
}
