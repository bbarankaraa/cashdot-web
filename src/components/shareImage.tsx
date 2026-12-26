import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { content, type Lang } from "@/config/content";

export async function shareImage(lang: Lang, size: { width: number; height: number }) {
  const file = async (path: string, type: string) =>
    `data:image/${type};base64,${(await readFile(join(process.cwd(), "public", path))).toString("base64")}`;
  const [icon, screen] = await Promise.all([file("icon.png", "png"), file(`media/${content[lang].media}/calendar.jpg`, "jpeg")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#10241c", color: "#ecf1ed", padding: "0 90px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 40 }}>
            <img src={icon} width={84} height={84} style={{ borderRadius: 20, marginRight: 22 }} alt="" />
            Cashdot
          </div>
          {content[lang].hero.title.split("\n").map((line) => (
            <div key={line} style={{ fontSize: 82, marginTop: 18, letterSpacing: -3 }}>{line}</div>
          ))}
        </div>
        <img src={screen} width={320} height={696} style={{ borderRadius: 44, border: "10px solid #050b08", marginTop: 70 }} alt="" />
      </div>
    ),
    size,
  );
}
