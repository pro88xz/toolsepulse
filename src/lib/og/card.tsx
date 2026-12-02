import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const PAPER = "#f6f5f0";
const INK = "#15181b";
const MUTED = "#5b636c";
const GREEN = "#0e5a3a";

/** Shared share-card layout. Uses plain "NGN"/"GHS" so it renders with the built-in font. */
export function card({ kicker, title, figure, footnote }: { kicker: string; title: string; figure?: string; footnote?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: "64px 72px",
          borderTop: `16px solid ${GREEN}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>ToolsePulse</div>
          <div style={{ fontSize: 22, color: MUTED, letterSpacing: 3, textTransform: "uppercase" }}>{kicker}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: figure ? 48 : 68, fontWeight: 600, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
          {figure && <div style={{ marginTop: 18, fontSize: 104, fontWeight: 700, color: GREEN, letterSpacing: -3 }}>{figure}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: `2px solid ${INK}`, paddingTop: 20, fontSize: 24, color: MUTED }}>
          <span>{footnote ?? "Every band and deduction shown"}</span>
          <span>toolsepulse.co</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
