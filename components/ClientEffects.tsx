"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Un solo efecto para todo lo que no es la sección de pestañas:
// medición de CTAs (listener delegado), barra móvil tras el hero, cierre del menú móvil y vapor visible.
export function ClientEffects() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-cta]");
      if (el) track(`cta_${el.dataset.cta}_click`, { location: el.dataset.location ?? "" });
      if ((e.target as Element).closest(".mnav__panel a")) document.querySelector<HTMLDetailsElement>("[data-mnav]")?.removeAttribute("open");
    };
    document.addEventListener("click", onClick);

    // La intro se salta con un toque o con Escape.
    const skipIntro = () => document.documentElement.classList.add("no-intro");
    const onIntroClick = (e: MouseEvent) => (e.target as Element).closest(".intro") && skipIntro();
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && skipIntro();
    document.addEventListener("click", onIntroClick);
    document.addEventListener("keydown", onEsc);

    const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
    const hero = document.querySelector("#inicio");
    const barIo = new IntersectionObserver(([e]) => {
      const show = !e.isIntersecting && e.boundingClientRect.top < 0;
      bar?.classList.toggle("is-shown", show);
      bar?.toggleAttribute("inert", !show);
    });
    if (hero && bar) barIo.observe(hero);

    const steamIo = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting)),
    );
    document.querySelectorAll("[data-steam]").forEach((s) => steamIo.observe(s));

    // Estados del pedido: se "arman" (apagados) solo con JS y sin movimiento reducido, y se completan una sola vez a la vista.
    const doneIo = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-playing");
          doneIo.unobserve(e.target);
        }),
      { threshold: 0.6 },
    );
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-complete]").forEach((el) => {
        el.classList.add("is-armed");
        doneIo.observe(el);
      });
    }

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("click", onIntroClick);
      document.removeEventListener("keydown", onEsc);
      barIo.disconnect();
      steamIo.disconnect();
      doneIo.disconnect();
    };
  }, []);
  return null;
}
