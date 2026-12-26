import { content, languageInfo, type Lang } from "@/config/content";
import { site } from "@/config/site";
import { Faq } from "./Faq";
import { Features } from "./Features";
import { Footer } from "./Footer";
import { FloatingCta, Header } from "./Header";
import { Hero } from "./Hero";
import { AskLanguage } from "./Language";
import { Month } from "./Month";
import { Pricing } from "./Pricing";
import { Setup } from "./Setup";

export function Home({ lang }: { lang: Lang }) {
  const c = content[lang];
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: site.name,
      description: c.description,
      applicationCategory: "FinanceApplication",
      operatingSystem: "iOS 18",
      inLanguage: lang,
      ...(site.url ? { url: site.url + languageInfo(lang).href } : {}),
      ...(site.appStoreUrl ? { downloadUrl: site.appStoreUrl } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <Header lang={lang} />
      <FloatingCta lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <Month lang={lang} />
        <Features lang={lang} />
        <Setup lang={lang} />
        <Pricing lang={lang} />
        <Faq lang={lang} />
      </main>
      <Footer lang={lang} />
      {lang === "en" && <AskLanguage />}
    </>
  );
}
