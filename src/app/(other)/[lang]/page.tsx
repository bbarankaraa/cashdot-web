import { Home } from "@/components/Home";
import type { Lang } from "@/config/content";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <Home lang={(await params).lang as Lang} />;
}
