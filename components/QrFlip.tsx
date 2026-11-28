"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

// Tarjeta que gira al tocarla: de frente el atril con el QR, detrás el menú que se abre en el celular.
// Es un div con role="button" porque las caras llevan párrafos y listas, que no pueden ir dentro de <button>.
// La primera vez que aparece en pantalla hace un amago de giro y el QR pulsa (is-hinting; el CSS lo apaga con movimiento reducido).
export function QrFlip({ front, back }: { front: React.ReactNode; back: React.ReactNode }) {
  const [flipped, setFlipped] = useState(false);
  const [hinting, setHinting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setHinting(true);
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    setFlipped((f) => !f);
    setHinting(false);
  };

  return (
    <div className="qr-flip">
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? "Volver al atril de la Mesa 4" : "Ver el menú QR que abre el cliente de la Mesa 4"}
        className={`qr-flip__card${flipped ? " is-flipped" : ""}${hinting ? " is-hinting" : ""}`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
      >
        <div className="qr-flip__face qr-flip__front" aria-hidden="true">
          {front}
        </div>
        <div className="qr-flip__face qr-flip__back" aria-hidden="true">
          {back}
        </div>
      </div>
      <p className="qr-flip__hint" aria-hidden="true">
        <Icon name="sync" size={18} />
        {flipped ? "Toca para volver al atril" : "Toca para ver el menú"}
      </p>
    </div>
  );
}
