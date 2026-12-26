import type { ReactNode } from "react";
import { Shell, metadataFor } from "@/components/Shell";
import { languages, type Lang } from "@/config/content";

export { viewport } from "@/components/Shell";

type Params = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => languages.filter((l) => l.lang !== "en").map(({ lang }) => ({ lang }));
export const generateMetadata = async ({ params }: Params) => metadataFor((await params).lang as Lang);

export default async function Layout({ children, params }: Params & { children: ReactNode }) {
  return <Shell lang={(await params).lang as Lang}>{children}</Shell>;
}
