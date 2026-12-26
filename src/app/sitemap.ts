import type { MetadataRoute } from "next";
import { languages as all } from "@/config/content";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const languages = Object.fromEntries(all.map((l) => [l.lang, l.lang === "en" ? site.url : site.url + l.href]));
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
