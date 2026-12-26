import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import type { ReactNode } from "react";
import { content, languageInfo, languages, type Lang } from "@/config/content";
import { site } from "@/config/site";
import { MotionProvider } from "./Motion";
import { SmoothScroll } from "./SmoothScroll";
import "lenis/dist/lenis.css";
import "@/app/globals.css";

const font = Nunito({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font" });

export const viewport: Viewport = { themeColor: "#ecf1ed", width: "device-width", initialScale: 1 };

export function metadataFor(lang: Lang): Metadata {
  const c = content[lang];
  const path = languageInfo(lang).href;
  return {
    ...(site.url ? { metadataBase: new URL(site.url) } : {}),
    alternates: { canonical: path, languages: { ...Object.fromEntries(languages.map((l) => [l.lang, l.href])), "x-default": "/" } },
    title: c.title,
    description: c.description,
    applicationName: site.name,
    openGraph: { type: "website", locale: c.locale, siteName: site.name, title: c.title, description: c.description, url: path },
    twitter: { card: "summary_large_image", title: c.title, description: c.description },
    formatDetection: { telephone: false },
  };
}

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={font.variable}>
      <body>
        <a className="skip" href="#main">{content[lang].skip}</a>
        <SmoothScroll />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
