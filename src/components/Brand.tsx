import { content, type Lang } from "@/config/content";
import { site } from "@/config/site";
import { AppleIcon, Mark } from "./Icons";

export function Brand({ size, href }: { size: number; href?: string }) {
  const inner = (
    <>
      <span className="brand-mark" style={{ width: size, height: size }}><Mark /></span>
      <span>{site.name}</span>
    </>
  );
  return href ? <a href={href} className="brand">{inner}</a> : <div className="brand">{inner}</div>;
}

export function StoreButton({ lang, small }: { lang: Lang; small?: boolean }) {
  const { cta } = content[lang];
  const className = `btn btn-primary ${small ? "btn-sm" : ""}`;
  const icon = <AppleIcon width={small ? 12 : 15} height={small ? 14 : 18} />;
  return site.appStoreUrl ? (
    <a href={site.appStoreUrl} className={className}>{icon}{cta.store}</a>
  ) : (
    <span className={`${className} is-soon`}>{icon}{cta.soon}</span>
  );
}
