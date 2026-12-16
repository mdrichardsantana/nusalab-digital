import { ImageResponse } from "next/og";

export const alt = "NusaLab Digital | Studio Produk Digital & Web";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const OG_COLORS = {
  background: "#FAFAF7",
  foreground: "#0F172A",
  muted: "#475569",
  border: "#E2E8F0",
  accent: "#4F46E5",
} as const;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: OG_COLORS.background,
          color: OG_COLORS.foreground,
          border: `1px solid ${OG_COLORS.border}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "28px",
            fontWeight: 700,
          }}
        >
          <span>NusaLab</span>
          <span style={{ color: OG_COLORS.muted, fontWeight: 500 }}>
            Digital
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "920px",
          }}
        >
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            Produk digital yang bekerja sekeras bisnis Anda.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: OG_COLORS.muted,
            }}
          >
            Pengembangan Web, Desain UI/UX, dan Produk Digital
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${OG_COLORS.border}`,
            paddingTop: "24px",
            fontSize: "22px",
          }}
        >
          <span style={{ color: OG_COLORS.accent, fontWeight: 600 }}>
            Hitung Estimasi &amp; Kirim Brief Proyek
          </span>
          <span style={{ color: OG_COLORS.muted }}>
            Portofolio Agensi Fiktif
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
