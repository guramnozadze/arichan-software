import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PROJECTS, SITE } from "@/content/site";
import { MARK_REST, projectMark } from "@/lib/mark";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageAlt = `${SITE.studio} - independent software studio of ${SITE.person}`;
export const ogImageContentType = "image/png";

const BG = "#0b0b0a";
const FG = "#ecebe6";
const MUTE = "#8f8c84";
const LINE = "rgba(236,235,230,0.14)";

async function loadFonts() {
  const dir = join(process.cwd(), "app/og-assets");
  const [wide, regular, italic] = await Promise.all([
    readFile(join(dir, "MonaSans-Wide-SemiBold.woff")),
    readFile(join(dir, "MonaSans-Regular.woff")),
    readFile(join(dir, "Newsreader-LightItalic.woff")),
  ]);
  return [
    { name: "Mona Wide", data: wide, weight: 600 as const, style: "normal" as const },
    { name: "Mona", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Newsreader", data: italic, weight: 300 as const, style: "italic" as const },
  ];
}

export async function renderOgImage() {
  const fonts = await loadFonts();
  const mark = projectMark(MARK_REST.yaw, MARK_REST.pitch, 100);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          background: BG,
          color: FG,
          fontFamily: "Mona",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="38" height="38" viewBox="0 0 100 100">
              <path d={mark.visible} fill="none" stroke={FG} strokeWidth={3.2} strokeLinejoin="round" />
            </svg>
            <span>{SITE.studio}</span>
          </div>
          <span style={{ color: MUTE }}>{SITE.person}</span>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 780 }}>
            <span style={{ fontFamily: "Mona Wide", fontSize: 66, lineHeight: 1.02, letterSpacing: "-0.04em" }}>
              Digital products with the finish of a studio
            </span>
            <span style={{ fontFamily: "Newsreader", fontStyle: "italic", fontSize: 66, lineHeight: 1.1, color: MUTE, letterSpacing: "-0.02em" }}>
              and the rigour of an engineer.
            </span>
          </div>
          <svg width="230" height="230" viewBox="0 0 100 100">
            <path d={mark.hidden} fill="none" stroke={FG} strokeOpacity={0.35} strokeWidth={0.45} strokeDasharray="1.5 1.5" />
            <path d={mark.visible} fill="none" stroke={FG} strokeWidth={0.6} strokeLinejoin="round" />
          </svg>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1px solid ${LINE}`,
            paddingTop: 22,
            fontSize: 22,
            color: MUTE,
          }}
        >
          <span>Selected work</span>
          <span style={{ color: FG }}>{PROJECTS.map((p) => p.name).join("   /   ")}</span>
        </div>
      </div>
    ),
    { ...ogImageSize, fonts },
  );
}
