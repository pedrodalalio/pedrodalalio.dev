import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// O mesmo quadrado "PD" do topo do site.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f2b441",
          borderRadius: 14,
          color: "#0f2024",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        PD
      </div>
    ),
    size,
  );
}
