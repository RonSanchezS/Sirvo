import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";
import { BRAND } from "@/lib/brand";

export const alt = "Sirvo: menú QR y pedidos a cocina para restaurantes en Bolivia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// PNG del logo oficial (convertido del webp sin cambios de color) porque el renderizador de OG no lee webp.
const logoSrc = `data:image/png;base64,${await readFile(join(process.cwd(), "assets/sirvo-logo.png"), "base64")}`;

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
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={logoSrc} width={420} height={151} />
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1, maxWidth: 960 }}>
          Tus clientes piden desde la mesa. La cocina lo recibe al instante.
        </div>
        <div style={{ fontSize: 30, color: BRAND.inkMuted }}>Menú QR para restaurantes en Bolivia</div>
      </div>
    ),
    size,
  );
}
