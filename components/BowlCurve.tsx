// La curva del bol como divisor suave: pinta el color de la sección anterior sobre el borde de la siguiente.
export function BowlCurve({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className ? `bowl-curve ${className}` : "bowl-curve"}
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
    >
      <path d="M0 0H1440V0C1080 64 360 64 0 0Z" fill="currentColor" />
    </svg>
  );
}
