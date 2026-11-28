import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";
import { Logo } from "@/components/Logo";

export const alt = "Sirvo: menú QR y pedidos a cocina para restaurantes en Bolivia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 40,
          padding: "0 96px",
          background: BRAND.bg,
          color: BRAND.ink,
        }}
      >
        <Logo width={420} />
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1, maxWidth: 960 }}>
          Tus clientes piden desde la mesa. La cocina lo recibe en segundos.
        </div>
        <div style={{ fontSize: 30, color: BRAND.inkMuted }}>Menú QR para restaurantes en Bolivia</div>
      </div>
    ),
    size,
  );
}
