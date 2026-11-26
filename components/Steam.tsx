// Los tres hilos de vapor del logo: marcador de "caliente / en vivo". Geometría, no ilustración.
export function Steam({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      data-steam
      className={className ? `steam ${className}` : "steam"}
      viewBox="0 0 48 32"
      fill="none"
      strokeWidth="4.5"
      strokeLinecap="round"
    >
      <path d="M10 28c-4-5 4-8 0-13s4-8 0-12" />
      <path d="M24 26c-4-5 4-8 0-13s4-8 0-11" />
      <path d="M38 28c-4-5 4-8 0-13s4-8 0-12" />
    </svg>
  );
}
