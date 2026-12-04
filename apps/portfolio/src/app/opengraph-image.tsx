import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.role.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Linhas tracejadas convergindo num ponto de luz, como na página inicial.
const lines = [70, 150, 230, 310, 390, 470, 550]
  .map((y, i) => {
    const wobble = (i % 2 ? 1 : -1) * (60 + 20 * (i % 3));
    return `<path d="M-10 ${y} C 300 ${y + wobble}, 640 ${315 + (y - 315) * 0.2 - wobble * 0.5}, 860 315" fill="none" stroke="#8ba39f" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="3 9"/>`;
  })
  .join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${lines}<path d="M860 315 H1210" stroke="#f2b441" stroke-opacity="0.7" stroke-width="3"/></svg>`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0f2024",
          color: "#e3ebe8",
        }}
      >
        <img
          src={`data:image/svg+xml,${encodeURIComponent(svg)}`}
          width={1200}
          height={630}
          alt=""
          style={{ position: "absolute", inset: 0 }}
        />
        <div
          style={{
            position: "absolute",
            left: 660,
            top: 115,
            width: 400,
            height: 400,
            borderRadius: 200,
            background:
              "radial-gradient(circle, rgba(242,180,65,0.55) 0%, rgba(242,180,65,0.12) 30%, rgba(242,180,65,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 850,
            top: 305,
            width: 20,
            height: 20,
            borderRadius: 10,
            background: "#f2b441",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 56,
                height: 56,
                borderRadius: 12,
                background: "#f2b441",
                color: "#0f2024",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              PD
            </div>
            <div style={{ fontSize: 28, color: "#8ba39f" }}>pedrodalalio.dev</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
              {profile.name}
            </div>
            <div style={{ marginTop: 18, fontSize: 40, color: "#8ba39f" }}>{profile.role}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
