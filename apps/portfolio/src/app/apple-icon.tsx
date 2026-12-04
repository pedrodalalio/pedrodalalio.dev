import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Ícone da tela inicial no iPhone (o sistema arredonda os cantos).
export default function AppleIcon() {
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
          borderRadius: 0,
          color: "#0f2024",
          fontSize: 80,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        PD
      </div>
    ),
    size,
  );
}
