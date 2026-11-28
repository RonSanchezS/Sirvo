"use client";

import { useState } from "react";

// Tarjeta que gira al tocarla: de frente el atril con el QR, detrás el menú que se abre en el celular.
// Es un div con role="button" porque las caras llevan párrafos y listas, que no pueden ir dentro de <button>.
export function QrFlip({ front, back }: { front: React.ReactNode; back: React.ReactNode }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  return (
    <div className="qr-flip">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? "Volver al atril de la Mesa 4" : "Ver el menú QR que abre el cliente de la Mesa 4"}
        className={flipped ? "qr-flip__card is-flipped" : "qr-flip__card"}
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
        {flipped ? "Toca para volver al atril" : "Toca el QR para ver el menú"}
      </p>
    </div>
  );
}
