import Image from "next/image";
import logo from "@/public/brand/sirvo-logo.webp";

// Raster oficial (2000×717, fondo crema). Sin redibujar ni recolorear; sobre ciruela va en placa crema.
export function Logo({ plate = false, width = 120, eager = false }: { plate?: boolean; width?: number; eager?: boolean }) {
  const img = (
    <Image
      src={logo}
      alt="Sirvo"
      width={width}
      height={Math.round((width * 717) / 2000)}
      sizes={`${width}px`}
      {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
    />
  );
  return plate ? <span className="logo-plate">{img}</span> : img;
}
