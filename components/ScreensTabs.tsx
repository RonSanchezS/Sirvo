"use client";

import { useRef, useState, useSyncExternalStore } from "react";

export type Screen = { id: string; label: string; bullets: string[] };

const MQ = "(max-width: 47.99rem)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(MQ);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const noop = () => () => {};

// Pestañas ARIA en escritorio (flechas, Inicio, Fin); acordeón en móvil.
// Sin JavaScript se ven todos los paneles en orden.
// El chevron y los íconos llegan ya renderizados desde el servidor para no meter el mapa de íconos en el bundle del cliente.
export function ScreensTabs({ screens, visuals, icons, initial, chevron }: { screens: Screen[]; visuals: React.ReactNode[]; icons: React.ReactNode[]; initial: number; chevron: React.ReactNode }) {
  const mobile = useSyncExternalStore(subscribe, () => matchMedia(MQ).matches, () => false);
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const [active, setActive] = useState(initial);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = mobile ? active : active < 0 ? initial : active;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = screens.length;
    const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={hydrated ? "screens is-ready" : "screens"}>
      <div role="tablist" aria-label="Pantallas de Sirvo" className="screens__tabs">
        {screens.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={current === i}
            aria-controls={`panel-${s.id}`}
            tabIndex={current === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {icons[i]}
            {s.label}
          </button>
        ))}
      </div>
      {screens.map((s, i) => {
        const open = current === i;
        return (
          // Móvil: el acordeón oculta el panel con hidden. Escritorio: la pestaña inactiva queda en su lugar, oculta con
          // visibility (is-off), así la sección mide lo que el panel más alto y la página no salta al cambiar.
          <div key={s.id} className={hydrated && !open && !mobile ? "screens__item is-off" : "screens__item"}>
            <h3 className="screens__acc">
              <button
                type="button"
                id={`acc-${s.id}`}
                aria-expanded={!hydrated || open}
                aria-controls={`panel-${s.id}`}
                onClick={() => setActive(open ? -1 : i)}
              >
                {icons[i]}
                {s.label}
                {chevron}
              </button>
            </h3>
            <div
              id={`panel-${s.id}`}
              role={mobile ? "region" : "tabpanel"}
              aria-labelledby={mobile ? `acc-${s.id}` : `tab-${s.id}`}
              tabIndex={mobile ? undefined : 0}
              hidden={hydrated && !open && mobile}
              className="screens__panel"
            >
              <div className="screens__visual">{visuals[i]}</div>
              <ul className="screens__bullets">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
