import { shareImage } from "@/components/shareImage";
import type { Lang } from "@/config/content";

export { generateStaticParams } from "./layout";
export const alt = "Cashdot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  return shareImage((await params).lang as Lang, size);
}
