import type { ReactNode } from "react";
import { Shell, metadataFor } from "@/components/Shell";

export { viewport } from "@/components/Shell";
export const metadata = metadataFor("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
