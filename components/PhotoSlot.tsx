import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

// Hueco para una foto real de plato o restaurante boliviano. Si el archivo aún no existe en
// public/photos, se muestra el placeholder crema con su etiqueta FOTO: (sin imagen rota).
export function PhotoSlot({
  file,
  label,
  alt,
  sizes,
  className,
}: {
  file: string;
  label: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const src = `/photos/${file}`;
  const ready = existsSync(join(process.cwd(), "public", "photos", file));
  return (
    <figure className={className ? `photo ${className}` : "photo"} data-slot={file.replace(/\.\w+$/, "")} data-alt={alt}>
      {ready ? (
        <Image src={src} alt={alt} fill sizes={sizes} />
      ) : (
        <figcaption className="photo__label">FOTO: {label}</figcaption>
      )}
    </figure>
  );
}
