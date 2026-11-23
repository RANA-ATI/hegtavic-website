import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

const font = (p: string) => readFile(join(process.cwd(), "node_modules/geist/dist/fonts", p));

/** Social share image in the site's graphite / brand-green style. */
export async function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  const [semibold, mono, logo] = await Promise.all([
    font("geist-sans/Geist-SemiBold.ttf"),
    font("geist-mono/GeistMono-Medium.ttf"),
    readFile(join(process.cwd(), "src/assets/hegtavic-logo.png")),
  ]);
  const size = title.length > 70 ? 56 : title.length > 45 ? 64 : 76;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#16181A", position: "relative", fontFamily: "Geist" }}>
        <div style={{ position: "absolute", left: -260, top: -360, width: 780, height: 780, borderRadius: 9999, background: "#1F2E1D" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "64px 72px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={242} height={102} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Geist Mono", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#6CBD4D" }}>{eyebrow}</div>
            <div style={{ marginTop: 20, fontSize: size, lineHeight: 1.05, letterSpacing: -2, color: "#F7F9F8", maxWidth: 1000 }}>{title}</div>
          </div>
        </div>
        <div style={{ height: 8, background: "#6CBD4D" }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
