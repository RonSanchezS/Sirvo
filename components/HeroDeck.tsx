"use client";

import { useEffect, useRef, useState } from "react";

export type DeckCard = { id: string; label: string; art: React.ReactNode };

const PULL_MS = 560; // la carta sale del mazo, cambia de capa a mitad de camino y vuelve a su sitio
const CLOSE_MS = 420; // = --dur-long: el mazo termina de cerrarse antes de reordenarse

// Mazo del hero: las cartas se abren con hover (escritorio) o al quedar a la vista (táctil),
// y la carta que se toca pasa al frente. El orden del arreglo es el apilado: la última está al frente.
// Al quitar el mouse, salir de la vista o cambiar de pestaña, el mazo vuelve a su orden inicial.
export function HeroDeck({ cards, desc }: { cards: DeckCard[]; desc: string }) {
  const [initial] = useState(() => cards.map((c) => c.id));
  const [order, setOrder] = useState(initial);
  const [inView, setInView] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const resetTimer = useRef(0);
  const pulling = useRef(false);

  const resetLater = (ms: number) => {
    clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setOrder(initial), ms);
  };
  const cancelReset = () => clearTimeout(resetTimer.current);

  useEffect(() => {
    const el = deckRef.current;
    if (!el) return;
    // Sin hover (celular/tablet) el mazo se abre mientras está a la vista; en ambos casos, salir de la vista lo reinicia.
    const touch = window.matchMedia("(hover: none)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (touch) setInView(e.isIntersecting);
        if (!e.isIntersecting) {
          clearTimeout(resetTimer.current);
          setOrder(initial);
        }
      },
      { threshold: touch ? 0.6 : 0 },
    );
    io.observe(el);
    const onHide = () => {
      if (document.hidden) setOrder(initial);
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onHide);
      clearTimeout(resetTimer.current);
    };
  }, [initial]);

  const toFront = (card: HTMLElement, id: string) => {
    cancelReset();
    if (pulling.current || order[order.length - 1] === id) return;
    const bring = () => setOrder((o) => [...o.filter((x) => x !== id), id]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return bring();
    pulling.current = true;
    // --pull (CSS) dice hacia dónde sale cada carta; composite "add" lo suma a su pose de reposo o abierta.
    const pull = getComputedStyle(card).getPropertyValue("--pull").trim() || "translate(0, -10cqi)";
    card.animate([{ transform: "none" }, { transform: `${pull} scale(1.03)`, offset: 0.5 }, { transform: "none" }], {
      duration: PULL_MS,
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      composite: "add",
    });
    window.setTimeout(bring, PULL_MS / 2);
    window.setTimeout(() => (pulling.current = false), PULL_MS);
  };

  return (
    <figure className="shot hero-shot" data-slot="producto" data-kind="product">
      <div
        ref={deckRef}
        className={inView ? "shot__art deck is-open" : "shot__art deck"}
        onMouseEnter={cancelReset}
        onMouseLeave={() => resetLater(CLOSE_MS)}
        onFocus={cancelReset}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) resetLater(CLOSE_MS);
        }}
      >
        {cards.map((c) => {
          const z = order.indexOf(c.id);
          return (
            <div
              key={c.id}
              role="button"
              tabIndex={0}
              aria-label={c.label}
              aria-pressed={z === order.length - 1}
              className={`deck__card deck__card--${c.id}`}
              style={{ zIndex: z + 1 }}
              onClick={(e) => toFront(e.currentTarget, c.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toFront(e.currentTarget, c.id);
                }
              }}
            >
              <div aria-hidden="true">{c.art}</div>
            </div>
          );
        })}
      </div>
      <figcaption className="visually-hidden">{desc}</figcaption>
    </figure>
  );
}
