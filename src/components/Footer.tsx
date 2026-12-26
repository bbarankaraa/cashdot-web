import { content, type Lang } from "@/config/content";
import { site } from "@/config/site";
import { Brand, StoreButton } from "./Brand";
import { Reveal, WordsReveal } from "./Motion";

export function Footer({ lang }: { lang: Lang }) {
  const c = content[lang];
  return (
    <footer className="footer">
      <div className="cta container">
        <WordsReveal text={c.end.title} className="cta-title" />
        <Reveal className="hero-actions" delay={0.2}><StoreButton lang={lang} /></Reveal>
      </div>
      <div className="footer-bottom container">
        <div>
          <Brand size={36} />
          <p>© {new Date().getFullYear()} {site.name}. {c.end.rights}</p>
        </div>
        <nav aria-label={c.end.footer}>
          {c.nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          {site.privacyUrl && <a href={site.privacyUrl}>{c.end.privacy}</a>}
          {site.contactUrl && <a href={site.contactUrl}>{c.end.contact}</a>}
        </nav>
      </div>
    </footer>
  );
}
