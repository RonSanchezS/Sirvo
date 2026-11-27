import { ICON_STEAM } from "./Logo";

// Los tres hilos de vapor del logo: marcador de "caliente / en vivo". Mismos trazos que la variante del logo.
export function Steam({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      data-steam
      className={className ? `steam ${className}` : "steam"}
      viewBox="10 7 42 35"
    >
      {ICON_STEAM.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
