import { shareImage } from "@/components/shareImage";

export const alt = "Cashdot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage("en", size);
}
